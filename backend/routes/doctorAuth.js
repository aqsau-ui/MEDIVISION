const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const { body, validationResult } = require('express-validator');
const db = require('../config/database');
const { verifyPMDCNumber } = require('../services/pmdcVerification');

// PMDC Validation endpoint
router.post('/validate-pmdc', [
  body('pmdcNumber').trim().notEmpty().withMessage('PMDC number is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        errors: errors.array() 
      });
    }

    const { pmdcNumber, doctorName } = req.body;

    // Check if PMDC number is already registered in our database
    const [existingDoctors] = await db.query(
      'SELECT id FROM doctors WHERE pmdc_number = ?',
      [pmdcNumber]
    );

    if (existingDoctors.length > 0) {
      return res.json({ 
        success: false, 
        isValid: false,
        message: 'This PMDC number is already registered' 
      });
    }

    // Verify PMDC number from Pakistan Medical Commission website using Selenium
    const verificationResult = await verifyPMDCNumber(pmdcNumber, doctorName);
    
    res.json({ 
      success: true, 
      isValid: verificationResult.isValid,
      doctorName: verificationResult.doctorName,
      message: verificationResult.message
    });

  } catch (error) {
    console.error('PMDC validation error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'PMDC validation failed. Please try again.' 
    });
  }
});

// Doctor Register endpoint
router.post('/doctor-register', [
  body('fullName').trim().notEmpty().withMessage('Full name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('cnicNumber').trim().notEmpty().withMessage('CNIC number is required'),
  body('pmdcNumber').trim().notEmpty().withMessage('PMDC number is required'),
  body('phone').trim().notEmpty().withMessage('Phone number is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        errors: errors.array() 
      });
    }

    const { fullName, email, password, cnicNumber, pmdcNumber, phone } = req.body;

    // Basic PMDC number validation (length check only)
    if (!pmdcNumber || pmdcNumber.length < 5) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid PMDC number format. Please enter a valid PMDC registration number.'
      });
    }

    // Check if doctor already exists
    const [existingDoctors] = await db.query(
      'SELECT id FROM doctors WHERE email = ? OR pmdc_number = ?',
      [email, pmdcNumber]
    );

    if (existingDoctors.length > 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Email or PMDC number already registered' 
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Insert doctor into database
    const [result] = await db.query(
      `INSERT INTO doctors (full_name, email, password, cnic_number, pmdc_number, phone, created_at) 
       VALUES (?, ?, ?, ?, ?, ?, NOW())`,
      [fullName, email, hashedPassword, cnicNumber, pmdcNumber, phone]
    );

    res.status(201).json({ 
      success: true, 
      message: 'Registration successful',
      doctorId: result.insertId
    });

  } catch (error) {
    console.error('Doctor registration error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Registration failed. Please try again.' 
    });
  }
});

// Doctor Login endpoint
router.post('/doctor-login', [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        errors: errors.array() 
      });
    }

    const { email, password } = req.body;

    // Find doctor by email
    const [doctors] = await db.query(
      'SELECT id, full_name, email, password, pmdc_number FROM doctors WHERE email = ?',
      [email]
    );

    if (doctors.length === 0) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid email or password' 
      });
    }

    const doctor = doctors[0];

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, doctor.password);

    if (!isPasswordValid) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid email or password' 
      });
    }

    // Update last login
    await db.query(
      'UPDATE doctors SET last_login = NOW() WHERE id = ?',
      [doctor.id]
    );

    // Return doctor data (exclude password)
    res.json({ 
      success: true, 
      message: 'Login successful',
      doctor: {
        id: doctor.id,
        fullName: doctor.full_name,
        email: doctor.email,
        pmdcNumber: doctor.pmdc_number
      }
    });

  } catch (error) {
    console.error('Doctor login error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Login failed. Please try again.' 
    });
  }
});

module.exports = router;
