
# Debugging Log

## Week 02

### Issue 1: Incorrect Form Labels
- Problem: The Full Name input had an incorrect Email Address label.
- Solution: Corrected the label text and connected it to the input using the matching for and id attributes.

### Issue 2: Duplicate Instructions
- Problem: Required field instructions appeared twice.
- Solution: Removed the duplicate paragraph.

### Issue 3: Keyboard Accessibility
- Problem: Keyboard navigation needed testing.
- Solution: Tested Tab and Shift + Tab navigation and confirmed visible focus indicators.

### Issue 4: Lighthouse Audit
- Problem: Lighthouse could not audit a local file opened with file://.
- Solution: Started a local Python HTTP server and opened the form using localhost.

### Issue 5: HTML Validation
- Result: W3C Validator reported zero errors and zero warnings.
