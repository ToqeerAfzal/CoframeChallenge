(function CF_BenefitsBullets() {
  console.log('Adding key benefits section with icons');

  // Wait for DOM to be ready
  function addBenefitsSection() {
    // Find the headline element with ID lp-pom-text-421
    const headline = document.querySelector('#lp-pom-text-421');
    
    if (headline) {
      // Create benefits section
      const benefitsSection = document.createElement('div');
      benefitsSection.style.cssText = `
        margin-top: 30px;
        padding: 0 20px;
        max-width: 600px;
        margin-left: auto;
        margin-right: auto;
      `;
      
      // Benefits data with emoji icons
      const benefits = [
        { icon: '💧', text: 'Real-time hydration tracking' },
        { icon: '🧘', text: 'Stress level monitoring' },
        { icon: '⚡', text: 'Energy reserve insights' },
        { icon: '📊', text: 'Personalized wellness data' }
      ];
      
      // Create each benefit item
      benefits.forEach(benefit => {
        const benefitItem = document.createElement('div');
        benefitItem.style.cssText = `
          display: flex;
          align-items: center;
          margin-bottom: 15px;
          font-family: Arial, sans-serif;
          color: #333;
          font-size: 16px;
          line-height: 1.4;
        `;
        
        // Icon container
        const iconContainer = document.createElement('span');
        iconContainer.style.cssText = `
          font-size: 24px;
          margin-right: 12px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 30px;
        `;
        iconContainer.textContent = benefit.icon;
        
        // Text container
        const textContainer = document.createElement('span');
        textContainer.style.cssText = `
          flex: 1;
          font-weight: 500;
        `;
        textContainer.textContent = benefit.text;
        
        benefitItem.appendChild(iconContainer);
        benefitItem.appendChild(textContainer);
        benefitsSection.appendChild(benefitItem);
      });
      
      // Insert directly after the headline element
      headline.insertAdjacentElement('afterend', benefitsSection);
      
      console.log('Benefits section added successfully');
      
      // Emit variantRendered event
      window.CFQ = window.CFQ || [];
      window.CFQ.push({ emit: 'variantRendered' });
    } else {
      console.error('Headline element not found');
    }
  }
  
  // Execute when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addBenefitsSection);
  } else {
    addBenefitsSection();
  }
})();



// mobile

(function CF_BenefitsBullets() {
  console.log('Adding key benefits section with icons');

  // Wait for DOM to be ready
  function addBenefitsSection() {
    // Target both desktop and mobile headline IDs
    const headlineIds = ['#lp-pom-text-421', '#lp-pom-text-117'];
    
    headlineIds.forEach(headlineId => {
      const headline = document.querySelector(headlineId);
      
      if (headline) {
        // Create benefits section
        const benefitsSection = document.createElement('div');
        benefitsSection.style.cssText = `
          margin-top: 30px;
          padding: 0 20px;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        `;
        
        // Benefits data with emoji icons
        const benefits = [
          { icon: '💧', text: 'Real-time hydration tracking' },
          { icon: '🧘', text: 'Stress level monitoring' },
          { icon: '⚡', text: 'Energy reserve insights' },
          { icon: '📊', text: 'Personalized wellness data' }
        ];
        
        // Create each benefit item
        benefits.forEach(benefit => {
          const benefitItem = document.createElement('div');
          benefitItem.style.cssText = `
            display: flex;
            align-items: center;
            margin-bottom: 15px;
            font-family: Arial, sans-serif;
            color: #333;
            font-size: 16px;
            line-height: 1.4;
          `;
          
          // Icon container
          const iconContainer = document.createElement('span');
          iconContainer.style.cssText = `
            font-size: 24px;
            margin-right: 12px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            min-width: 30px;
          `;
          iconContainer.textContent = benefit.icon;
          
          // Text container
          const textContainer = document.createElement('span');
          textContainer.style.cssText = `
            flex: 1;
            font-weight: 500;
          `;
          textContainer.textContent = benefit.text;
          
          benefitItem.appendChild(iconContainer);
          benefitItem.appendChild(textContainer);
          benefitsSection.appendChild(benefitItem);
        });
        
        // Insert directly after the headline element
        headline.insertAdjacentElement('afterend', benefitsSection);
        
        console.log(`Benefits section added successfully after ${headlineId}`);
      } else {
        console.log(`Headline element ${headlineId} not found`);
      }
    });
    
    // Emit variantRendered event
    window.CFQ = window.CFQ || [];
    window.CFQ.push({ emit: 'variantRendered' });
  }
  
  // Execute when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addBenefitsSection);
  } else {
    addBenefitsSection();
  }
})();