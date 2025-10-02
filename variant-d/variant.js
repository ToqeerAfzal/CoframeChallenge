(function CF_Template() {
  console.log('Memory Air - Image Replacement Variant');

  // Target main product images and replace with AI-generated placeholders
  function replaceMainImages() {
    // First, update the main hero box background
    const mainHeroBox = document.querySelector('#lp-pom-box-14');
    if (mainHeroBox) {
      // High-quality AI-generated background for memory/brain wellness theme
      mainHeroBox.style.backgroundImage = 'url(https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1200&q=80)';
      mainHeroBox.style.backgroundSize = 'cover';
      mainHeroBox.style.backgroundPosition = 'center';
      mainHeroBox.style.backgroundRepeat = 'no-repeat';
      console.log('Updated main hero box background');
    }

    // Update the specific box #lp-pom-box-417 with medical themed background
    const targetBox = document.querySelector('#lp-pom-box-417');
    if (targetBox) {
      // Medical themed background image with appropriate dimensions (1032x954)
      targetBox.style.backgroundImage = 'url(https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1032&h=954&fit=crop&q=80)';
      targetBox.style.backgroundSize = 'cover';
      targetBox.style.backgroundPosition = 'center';
      targetBox.style.backgroundRepeat = 'no-repeat';
      targetBox.style.minHeight = '954px';
      console.log('Updated background for #lp-pom-box-417 with medical themed image');
    }
    
    // AI-generated wellness/memory device themed image placeholder
    // Using a high-quality placeholder that represents a modern wellness device
    const newImageUrl = 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&q=80'; // Medical/tech device focus
    
    // Alternative AI-style wellness/tech device images
    const alternativeImages = [
      'https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?w=800&q=80', // Modern medical device
      'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=800&q=80', // Health tech product
      'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=800&q=80'  // Sleep/wellness device
    ];

    // Target the main hero product images
    const mainProductSelectors = [
      '#lp-pom-image-137 img', // First main product image
      '#lp-pom-image-212 img', // Second occurrence
      '#lp-pom-image-163 img', // Product feature image
      '#lp-pom-image-166 img', // Another product view
      '#lp-pom-image-231 img', // Additional product image
      '#lp-pom-image-234 img'  // More product views
    ];

    let imageIndex = 0;
    mainProductSelectors.forEach((selector, index) => {
      const img = document.querySelector(selector);
      if (img) {
        // Use main image for first occurrence, then cycle through alternatives
        if (index === 0) {
          img.src = newImageUrl;
        } else {
          img.src = alternativeImages[imageIndex % alternativeImages.length];
          imageIndex++;
        }
        img.alt = 'Advanced Memory Enhancement Device - AI Generated';
        img.style.objectFit = 'cover';
        console.log(`Replaced image for ${selector}`);
      }
    });

    // Also update the main device images in "What's Included" section
    const includedProductImages = document.querySelectorAll('#lp-pom-image-201 img, #lp-pom-image-373 img');
    includedProductImages.forEach(img => {
      if (img) {
        img.src = 'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=800&q=80';
        img.alt = 'Memory Air Device Package - AI Generated';
        img.style.objectFit = 'contain';
      }
    });

    // Signal that variant has been rendered
    window.CFQ = window.CFQ || [];
    window.CFQ.push({ emit: 'variantRendered' });
    console.log('Image replacement variant applied successfully');
  }

  // Execute when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', replaceMainImages);
  } else {
    replaceMainImages();
  }
})();