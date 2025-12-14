# Voice Feature Testing Checklist ✅

## Pre-Testing Setup
- [ ] Both servers running (Backend: 5000, Frontend: 3000)
- [ ] Using Chrome or Edge browser
- [ ] Microphone permissions granted
- [ ] System audio working
- [ ] Patient logged in

---

## Test 1: Voice Input (Speech Recognition) 🎤

### Steps:
1. Navigate to Dr. Avatar page
2. Click the microphone button (🎤)
3. Verify button turns RED with pulsing animation
4. Verify avatar shows "🎤 Listening..." message
5. Speak clearly: "What is tuberculosis?"
6. Verify text appears in input box
7. Press Enter or click Send
8. Verify microphone stops listening

### Expected Results:
- ✅ Button changes to red with pulse animation
- ✅ Avatar message updates to "🎤 Listening..."
- ✅ Speech converts to text accurately
- ✅ Text appears in message input
- ✅ Button returns to normal after speech
- ✅ Message sends successfully

### Common Issues:
- ❌ No microphone access → Check browser permissions
- ❌ Text not appearing → Speak louder/clearer
- ❌ Button stays red → Click again to stop

---

## Test 2: Voice Output (Text-to-Speech) 🔊

### Steps:
1. Verify speaker button is TEAL (enabled by default)
2. Type a message: "What are TB symptoms?"
3. Press Send
4. Verify Dr. Jarvis speaks the response
5. Verify button shows wave animation while speaking
6. Verify avatar shows "🔊 Speaking..." indicator
7. Click speaker button to disable voice
8. Verify button turns GRAY
9. Send another message
10. Verify no voice output

### Expected Results:
- ✅ Speaker button is TEAL when enabled
- ✅ Bot response is spoken aloud
- ✅ Speaking animation on button
- ✅ "🔊 Speaking..." appears on avatar
- ✅ Button turns GRAY when disabled
- ✅ No voice when disabled

---

## Test 3: Combined Voice Interaction 🎤🔊

### Steps:
1. Enable voice output (speaker button TEAL)
2. Click microphone button
3. Ask: "How is pneumonia treated?"
4. Wait for response
5. Verify text AND voice response

### Expected Results:
- ✅ Microphone captures speech
- ✅ Text appears in chat
- ✅ Bot responds with text
- ✅ Bot speaks response automatically
- ✅ Smooth transition between listening and speaking

---

## Test 4: File Upload with Voice 📎🔊

### Steps:
1. Enable voice output
2. Click attachment button
3. Upload a chest X-ray image
4. Wait for analysis
5. Verify text analysis appears
6. Verify Dr. Jarvis speaks the analysis

### Expected Results:
- ✅ File uploads successfully
- ✅ Analysis text appears in chat
- ✅ Analysis is spoken automatically
- ✅ Voice explains the report clearly

---

## Test 5: Voice Controls Interactions ⚙️

### Steps:
1. Start voice input (microphone)
2. While listening, try typing
3. Verify both work
4. Start speaking while bot is speaking
5. Click stop speaking button
6. Verify speech stops immediately

### Expected Results:
- ✅ Can type while listening
- ✅ Stop speaking button works
- ✅ Microphone and speaker work independently
- ✅ No conflicts between features

---

## Test 6: Visual Feedback 👁️

### Steps:
1. Observe all button states:
   - Idle (gray)
   - Hover (border changes)
   - Listening (red pulse)
   - Speaking (teal wave)
   - Active (teal)
   - Disabled (gray with X)

2. Observe avatar states:
   - Idle message
   - Listening indicator
   - Speaking indicator
   - Avatar animations

### Expected Results:
- ✅ All button states clearly visible
- ✅ Hover effects work
- ✅ Animations smooth
- ✅ Avatar message updates
- ✅ Color coding intuitive

---

## Test 7: Browser Compatibility 🌐

### Test in Multiple Browsers:
- [ ] Chrome (Desktop)
- [ ] Edge (Desktop)
- [ ] Firefox (Text-to-speech only)
- [ ] Safari (if available)

### Expected:
- ✅ Chrome/Edge: Full functionality
- ✅ Firefox: Speech output only
- ✅ Safari: Limited features
- ✅ Graceful degradation

---

## Test 8: Error Handling ⚠️

### Steps:
1. Block microphone permissions
2. Try voice input
3. Verify alert message
4. Disable browser audio
5. Try voice output
6. Check console for errors

### Expected Results:
- ✅ Clear error messages
- ✅ No crashes
- ✅ Graceful fallbacks
- ✅ User-friendly alerts

---

## Test 9: Responsive Design 📱

### Steps:
1. Resize browser window to mobile size
2. Verify buttons still accessible
3. Test voice features on mobile size
4. Check avatar position
5. Verify all controls visible

### Expected Results:
- ✅ Buttons scale properly
- ✅ Voice features work on small screens
- ✅ Avatar adapts to screen size
- ✅ No overlapping elements

---

## Test 10: Performance ⚡

### Steps:
1. Send multiple messages with voice
2. Switch voice on/off repeatedly
3. Start/stop listening multiple times
4. Monitor page responsiveness
5. Check memory usage

### Expected Results:
- ✅ No lag in responses
- ✅ Smooth animations
- ✅ No memory leaks
- ✅ Quick state changes

---

## Sample Test Questions 📝

Use these to test voice input:
1. "What is tuberculosis?"
2. "How do I know if I have pneumonia?"
3. "What are the symptoms of TB?"
4. "Explain my chest X-ray"
5. "What is the difference between TB and pneumonia?"
6. "How is TB treated?"
7. "Can pneumonia be cured?"
8. "What causes lung infection?"

---

## Success Criteria ✅

All tests pass if:
- ✅ Voice input captures speech accurately
- ✅ Voice output speaks responses clearly
- ✅ Visual feedback is clear and intuitive
- ✅ No browser errors in console
- ✅ Works in Chrome and Edge
- ✅ Avatar animations smooth
- ✅ File upload + voice analysis works
- ✅ Error handling graceful
- ✅ Responsive on all screen sizes
- ✅ No performance issues

---

## Known Limitations ⚠️

1. Speech recognition requires Chrome/Edge
2. Voice input stops after one sentence
3. Background noise affects accuracy
4. Some browsers have limited support
5. Requires microphone permissions

---

## Testing Completed By:
- **Name**: _______________
- **Date**: _______________
- **Browser**: _______________
- **OS**: _______________
- **Overall Result**: PASS / FAIL

---

## Notes & Issues Found:
_Record any bugs or unexpected behavior here_

---

✅ **All tests passed? Great! Voice features are ready for production!**
