(function CF_Template() {
  console.log('Coframe variant: Starting comprehensive updates');

  // Wait for DOM to be ready and apply changes
  function applyVariant() {
    // Add urgency banner at the very top
    if (!document.querySelector('.urgency-banner')) {
      const urgencyBanner = document.createElement('div');
      urgencyBanner.className = 'urgency-banner fixed top-0 left-0 right-0 z-50 bg-solar text-primary text-center py-2 px-4';
      urgencyBanner.innerHTML = `
        <div class="flex items-center justify-center gap-2">
          <span class="animate-pulse">🔥</span>
          <span class="body-s font-medium">Limited Time: Get 3 months free + $500 in rewards</span>
          <span class="body-xs">• Ends in 48 hours</span>
        </div>
      `;
      document.body.prepend(urgencyBanner);
      
      // Adjust nav position for banner
      const nav = document.querySelector('nav');
      if (nav) {
        nav.style.marginTop = '32px';
      }
    }

    // Update main headline
    const heading = document.querySelector('.headline-xl.text-primaryReverse');
    if (heading) {
      heading.innerHTML = `
        <span>Join 45,000+ companies saving</span>
        <br>
        <span class="text-solar">$3.8 million per year</span>
      `;
      console.log('Main heading updated');
    }

    // Update the subheading if it exists
    const subheading = heading?.parentElement?.querySelector('.body-m.text-hushedReverse');
    if (subheading) {
      subheading.textContent = '⚡ Average setup time: 15 minutes • ROI in 30 days guaranteed';
    }

    // Make CTAs more compelling
    const ctaButtons = document.querySelectorAll('a[href="/see-a-demo"]');
    ctaButtons.forEach(btn => {
      if (btn.textContent.includes('See a demo')) {
        btn.innerHTML = '<span>Get instant access →</span>';
        btn.classList.add('animate-pulse');
      }
    });

    // Update "Get to know Ramp" section
    const getToKnowHeading = Array.from(document.querySelectorAll('h2')).find(
      h => h.textContent.includes('Get to know Ramp')
    );
    if (getToKnowHeading) {
      getToKnowHeading.textContent = '8-in-1 Platform That Pays for Itself';
      const subtitle = getToKnowHeading.parentElement?.querySelector('.body-m.text-hushed');
      if (subtitle) {
        subtitle.innerHTML = 'Customers save an average of <strong>5% on expenses</strong> in the first year';
      }
    }

    // Update "Don't just take our word for it" section
    const testimonialHeading = Array.from(document.querySelectorAll('h2')).find(
      h => h.textContent.includes("Don't just take our word for it")
    );
    if (testimonialHeading) {
      testimonialHeading.innerHTML = `
        <span>$150M+ saved by our customers</span>
        <br>
        <span class="body-l text-hushed">(and counting every second)</span>
      `;
    }

    // Add "How it works" section after the hero (keeping existing code)
    const heroSection = document.querySelector('.headline-xl.text-primaryReverse')?.closest('section');
    
    if (heroSection && !document.querySelector('.how-it-works-section')) {
      const howItWorksSection = document.createElement('section');
      howItWorksSection.className = 'how-it-works-section bg-white py-16 px-4 md:px-8 lg:px-12';
      
      howItWorksSection.innerHTML = `
        <div class="mx-auto w-full max-w-screen-2xl">
          <div class="text-center mb-12">
            <div class="inline-block bg-solar/10 text-primary px-3 py-1 rounded-full body-xs mb-4">
              🎯 PROVEN PROCESS
            </div>
            <h2 class="headline-m text-primary mb-4">Live in 15 minutes, saving in 30 days</h2>
            <p class="body-m text-hushed max-w-2xl mx-auto">
              While others take months, we'll have you up and running before lunch.
            </p>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div class="text-center">
              <div class="w-12 h-12 rounded-full bg-solar text-primary flex items-center justify-center mx-auto mb-4 font-semibold text-xl animate-bounce">
                ⚡
              </div>
              <h3 class="body-l font-medium mb-3">Instant setup</h3>
              <p class="body-m text-hushed">
                No demos, no sales calls. Just connect and go.
              </p>
            </div>
            
            <div class="text-center">
              <div class="w-12 h-12 rounded-full bg-solar text-primary flex items-center justify-center mx-auto mb-4 font-semibold text-xl">
                💳
              </div>
              <h3 class="body-l font-medium mb-3">Unlimited 1.5% cashback</h3>
              <p class="body-m text-hushed">
                On everything. No caps, no categories, no BS.
              </p>
            </div>
            
            <div class="text-center">
              <div class="w-12 h-12 rounded-full bg-solar text-primary flex items-center justify-center mx-auto mb-4 font-semibold text-xl">
                🤖
              </div>
              <h3 class="body-l font-medium mb-3">AI does the work</h3>
              <p class="body-m text-hushed">
                Receipts, reports, reconciliation—all automated.
              </p>
            </div>
          </div>
          
          <div class="text-center mt-12">
            <a href="/see-a-demo" class="inline-block relative flex justify-center items-center text-center rounded-md transition ease-in-out duration-300 body-m px-8 py-4 bg-solar hover:bg-solarLight text-primary font-medium shadow-lg transform hover:scale-105">
              Start saving now → 
            </a>
            <p class="body-xs text-hushed mt-3">No credit check • Cancel anytime</p>
          </div>
        </div>
      `;
      
      heroSection.insertAdjacentElement('afterend', howItWorksSection);
      console.log('How it works section added');
    }

    // Add floating social proof widget
    if (!document.querySelector('.social-proof-widget')) {
      const socialProof = document.createElement('div');
      socialProof.className = 'social-proof-widget fixed bottom-4 left-4 bg-white rounded-lg shadow-xl p-4 z-40 max-w-xs';
      socialProof.innerHTML = `
        <div class="flex items-center gap-3">
          <div class="animate-pulse">
            <div class="w-12 h-12 bg-solar rounded-full flex items-center justify-center text-xl">
              🎉
            </div>
          </div>
          <div>
            <div class="body-s font-medium text-primary">Acme Corp just saved $12,450</div>
            <div class="body-xs text-hushed">2 minutes ago • San Francisco, CA</div>
          </div>
        </div>
      `;
      document.body.appendChild(socialProof);
      
      // Auto-hide after 10 seconds
      setTimeout(() => {
        socialProof.style.display = 'none';
      }, 10000);
    }

    // Update email form placeholder text
    const emailInputs = document.querySelectorAll('input[type="email"]');
    emailInputs.forEach(input => {
      input.placeholder = '💌 Your work email (get instant access)';
    });

    // Update form submit buttons
    const submitButtons = document.querySelectorAll('button[type="submit"]');
    submitButtons.forEach(btn => {
      if (btn.textContent.includes('Get started')) {
        btn.innerHTML = '<div class="relative">Claim your $500 bonus →</div>';
        btn.style.background = 'linear-gradient(90deg, #F4E869 0%, #FFD700 100%)';
      }
    });

    // Update "Time is money" section if it hasn't been changed yet
    const timeMoneyHeading = Array.from(document.querySelectorAll('h2')).find(
      h => h.textContent.includes('Time is money')
    );
    if (timeMoneyHeading) {
      timeMoneyHeading.innerHTML = `
        Your CFO will <span class="text-solar">love you</span> for this
      `;
    }

    // Add trust badges near footer
    const footerEmailSection = document.querySelector('.bg-white.spacer-p-t-l.spacer-p-b-l');
    if (footerEmailSection && !document.querySelector('.trust-badges')) {
      const trustBadges = document.createElement('div');
      trustBadges.className = 'trust-badges text-center mb-8';
      trustBadges.innerHTML = `
        <div class="flex items-center justify-center gap-6 flex-wrap">
          <span class="body-xs text-hushed">🔒 Bank-level security</span>
          <span class="body-xs text-hushed">✓ SOC 2 Type II</span>
          <span class="body-xs text-hushed">🏆 #1 on G2</span>
          <span class="body-xs text-hushed">⭐ 4.8/5 (2,000+ reviews)</span>
        </div>
      `;
      footerEmailSection.prepend(trustBadges);
    }

    // Emit variantRendered event
    window.CFQ = window.CFQ || [];
    window.CFQ.push({ emit: 'variantRendered' });
    console.log('All variant updates applied successfully');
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