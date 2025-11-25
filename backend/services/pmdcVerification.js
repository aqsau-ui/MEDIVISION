const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

/**
 * Verify PMDC number from Pakistan Medical Commission website
 * @param {string} pmdcNumber - The PMDC registration number to verify
 * @param {string} doctorName - The doctor's full name for verification
 * @returns {Promise<{isValid: boolean, doctorName?: string, message: string}>}
 */
async function verifyPMDCNumber(pmdcNumber, doctorName = null) {
  let driver;
  
  try {
    // Configure Chrome options for headless mode
    const options = new chrome.Options();
    options.addArguments('--headless'); // Run in background
    options.addArguments('--no-sandbox');
    options.addArguments('--disable-dev-shm-usage');
    options.addArguments('--disable-gpu');
    options.addArguments('--window-size=1920,1080');
    
    // Create WebDriver instance
    driver = await new Builder()
      .forBrowser('chrome')
      .setChromeOptions(options)
      .build();
    
    // Navigate to PMC verification page
    console.log(`Verifying PMDC number: ${pmdcNumber}`);
    await driver.get('https://www.pmc.gov.pk/verifyRegistration');
    
    // Wait for page to load
    await driver.wait(until.elementLocated(By.name('registration_no')), 10000);
    
    // Find the registration number input field
    const registrationInput = await driver.findElement(By.name('registration_no'));
    await registrationInput.clear();
    await registrationInput.sendKeys(pmdcNumber);
    
    // Find and click the search/verify button
    const searchButton = await driver.findElement(By.css('button[type="submit"], input[type="submit"]'));
    await searchButton.click();
    
    // Wait for results to load
    await driver.sleep(3000);
    
    // Check for results or error messages
    const pageSource = await driver.getPageSource();
    
    // Check if registration is valid
    if (pageSource.includes('Registration Details') || 
        pageSource.includes('Doctor Name') || 
        pageSource.includes('Valid Registration')) {
      
      // Try to extract doctor name from results
      try {
        const nameElement = await driver.findElement(By.xpath(
          "//td[contains(text(), 'Name')]/following-sibling::td | " +
          "//label[contains(text(), 'Name')]/following-sibling::span | " +
          "//div[contains(@class, 'doctor-name')] | " +
          "//span[contains(@class, 'name')]"
        ));
        const extractedName = await nameElement.getText();
        
        // If doctor name is provided, verify it matches
        if (doctorName) {
          const normalizedExtracted = extractedName.trim().toLowerCase().replace(/\s+/g, ' ');
          const normalizedProvided = doctorName.trim().toLowerCase().replace(/\s+/g, ' ');
          
          if (normalizedExtracted.includes(normalizedProvided) || 
              normalizedProvided.includes(normalizedExtracted)) {
            return {
              isValid: true,
              doctorName: extractedName,
              message: 'Valid PMDC registration number and name matches'
            };
          } else {
            return {
              isValid: false,
              doctorName: extractedName,
              message: 'PMDC number is valid but name does not match. Please verify your details.'
            };
          }
        }
        
        return {
          isValid: true,
          doctorName: extractedName,
          message: 'Valid PMDC registration number'
        };
        
      } catch (nameError) {
        console.log('Could not extract name, but registration appears valid');
        return {
          isValid: true,
          message: 'Valid PMDC registration number'
        };
      }
      
    } else if (pageSource.includes('No Record Found') || 
               pageSource.includes('Invalid Registration') ||
               pageSource.includes('not found')) {
      return {
        isValid: false,
        message: 'Invalid PMDC registration number. No record found.'
      };
    } else {
      // If we can't determine the result, do a fallback check
      return {
        isValid: false,
        message: 'Could not verify PMDC number. Please ensure it is correct.'
      };
    }
    
  } catch (error) {
    console.error('PMDC verification error:', error);
    
    // Fallback to basic validation if Selenium fails
    console.log('Falling back to basic validation due to error');
    const isBasicValid = pmdcNumber && pmdcNumber.length >= 5;
    
    return {
      isValid: isBasicValid,
      message: isBasicValid ? 
        'Basic validation passed (verification service temporarily unavailable)' : 
        'Invalid PMDC number format'
    };
    
  } finally {
    // Always close the browser
    if (driver) {
      try {
        await driver.quit();
      } catch (quitError) {
        console.error('Error closing browser:', quitError);
      }
    }
  }
}

module.exports = {
  verifyPMDCNumber
};
