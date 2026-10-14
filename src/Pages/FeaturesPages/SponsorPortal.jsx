import React from 'react'
import SponsorBusinessHero from '../../components/FeaturesPages/SponsorshipPage Components/SponsorBusinessHero'
import SponsorBusinessContent from '../../components/FeaturesPages/SponsorshipPage Components/SponsorBusinessContent'
import SponsorBusinessHeader from '../../components/FeaturesPages/SponsorshipPage Components/SponsorBusinessHeader'
import SponsorBusinessCards from '../../components/FeaturesPages/SponsorshipPage Components/SponsorBusinessCards'
import SponsorBusinessFaqHeader from '../../components/FeaturesPages/SponsorshipPage Components/SponsorBusinessFaqHeader'
import SponsorBusinessFaqs from '../../components/FeaturesPages/SponsorshipPage Components/SponsorBusinessFaqs'
import SponsorBusinessCta from '../../components/FeaturesPages/SponsorshipPage Components/SponsorBusinessCta'

const SponsorPortal = () => {
  return (
    <div>
      <SponsorBusinessHero />
      <SponsorBusinessContent />
      <SponsorBusinessHeader />
      <SponsorBusinessCards />
      <SponsorBusinessFaqHeader />
      <SponsorBusinessFaqs />
      <SponsorBusinessCta />
    </div>
  )
}

export default SponsorPortal