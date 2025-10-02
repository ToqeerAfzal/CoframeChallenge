(function CF_Template() {
  console.log('Coframe variant: Starting updates');

  // Wait for DOM to be ready and apply changes
  function applyVariant() {
    // First, update the heading
    const heading = document.querySelector('.headline-xl.text-primaryReverse');
    
    if (heading) {
      heading.textContent = 'Stop drowning in receipts. Start scaling faster.';
      console.log('Heading updated successfully');
    }
    
    // Add "How it works" section after the hero
    const heroSection = document.querySelector('.headline-xl.text-primaryReverse')?.closest('section');
    
    if (heroSection && !document.querySelector('.how-it-works-section')) {
      // Create the How it Works section
      const howItWorksSection = document.createElement('section');
      howItWorksSection.className = 'how-it-works-section bg-white py-16 px-4 md:px-8 lg:px-12';
      
      howItWorksSection.innerHTML = `
        <div class="mx-auto w-full max-w-screen-2xl">
          <div class="text-center mb-12">
            <h2 class="headline-m text-primary mb-4">How it works</h2>
            <p class="body-m text-hushed max-w-2xl mx-auto">
              Get up and running in minutes. Ramp automates your expense management so you can focus on growth.
            </p>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <!-- Step 1 -->
            <div class="text-center">
              <div class="w-12 h-12 rounded-full bg-solar text-primary flex items-center justify-center mx-auto mb-4 font-semibold text-xl">
                1
              </div>
              <h3 class="body-l font-medium mb-3">Sign up in seconds</h3>
              <p class="body-m text-hushed">
                Connect your bank account and set up your team. No lengthy paperwork required.
              </p>
            </div>
            
            <!-- Step 2 -->
            <div class="text-center">
              <div class="w-12 h-12 rounded-full bg-solar text-primary flex items-center justify-center mx-auto mb-4 font-semibold text-xl">
                2
              </div>
              <h3 class="body-l font-medium mb-3">Issue cards instantly</h3>
              <p class="body-m text-hushed">
                Create virtual or physical cards with built-in spending controls for your team.
              </p>
            </div>
            
            <!-- Step 3 -->
            <div class="text-center">
              <div class="w-12 h-12 rounded-full bg-solar text-primary flex items-center justify-center mx-auto mb-4 font-semibold text-xl">
                3
              </div>
              <h3 class="body-l font-medium mb-3">Automate everything</h3>
              <p class="body-m text-hushed">
                Expenses submit themselves, receipts match automatically, and books close faster.
              </p>
            </div>
          </div>
          
          <div class="text-center mt-12">
            <a href="/see-a-demo" class="inline-block relative flex justify-center items-center text-center rounded-md transition ease-in-out duration-300 body-m px-6 py-3 bg-solar hover:bg-solarLight text-primary">
              See how it works
            </a>
          </div>
        </div>
      `;
      
      // Insert the new section after the hero
      heroSection.insertAdjacentElement('afterend', howItWorksSection);
      console.log('How it works section added successfully');
    }
    
    // Emit variantRendered event
    window.CFQ = window.CFQ || [];
    window.CFQ.push({ emit: 'variantRendered' });
    return true;
  }

  // Try to apply variant immediately
  if (!applyVariant()) {
    // If not ready, wait for DOM content to be loaded
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', applyVariant);
    } else {
      // Try again after a short delay in case of dynamic content
      setTimeout(applyVariant, 100);
    }
  }
})();