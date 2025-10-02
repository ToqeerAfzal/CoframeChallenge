(function CF_Template() {
  console.log('Coframe variant: Starting heading update');

  // Wait for DOM to be ready and find the heading
  function updateHeading() {
    // Target the specific heading with the correct classes
    const heading = document.querySelector('.headline-xl.text-primaryReverse');
    
    if (heading) {
      // Change to something more interesting and engaging
      heading.textContent = 'Stop drowning in receipts. Start scaling faster.';
      console.log('Heading updated successfully:', heading.textContent);
      
      // Emit variantRendered event
      window.CFQ = window.CFQ || [];
      window.CFQ.push({ emit: 'variantRendered' });
      return true;
    }
    
    // If not found, try with all three classes
    const headingAlt = document.querySelector('.leading-trim.headline-xl.text-primaryReverse');
    if (headingAlt) {
      headingAlt.textContent = 'Stop drowning in receipts. Start scaling faster.';
      console.log('Heading found and updated with full selector');
      
      window.CFQ = window.CFQ || [];
      window.CFQ.push({ emit: 'variantRendered' });
      return true;
    }
    
    console.log('Heading with classes .headline-xl.text-primaryReverse not found');
    return false;
  }

  // Try to update immediately
  if (!updateHeading()) {
    // If not found, wait for DOM content to be loaded
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', updateHeading);
    } else {
      // Try again after a short delay in case of dynamic content
      setTimeout(updateHeading, 100);
    }
  }
})();