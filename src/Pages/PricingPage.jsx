import React from 'react'
import PricingPageSection from '../components/Pricing Components/PricingPageSection'
import PricingCards from '../components/Pricing Components/PricingCards'
import PricingPageHeading from '../components/Pricing Components Components/PricingPageHeading'
import PricingPageFeatures from '../components/Pricing Components Components/PricingPageFeatures'
import PricingPageFaqHeader from '../components/Pricing Components/PricingPageFaqHeader'
import PricingPageFaqs from '../components/Pricing Components/PricingPageFaqs'
import FinalCta from '../components/Pricing Components/FinalCta'

const PricingPage = () => {
  return (
    <div className="space-y-8">
      <PricingPageSection />
      <PricingCards />
      <PricingPageHeading />
      <PricingPageFeatures />
      <PricingPageFaqHeader />
      <PricingPageFaqs />
      <FinalCta />
    </div>
  )
}

export default PricingPage
