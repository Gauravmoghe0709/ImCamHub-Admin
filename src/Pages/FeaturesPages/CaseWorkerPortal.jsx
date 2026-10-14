import React from 'react'
import CaseworkerPortalHero from '../../components/FeaturesPages/CaseworkerComponents/CaseworkerPortalHero'
import CaseworkerPortalContent from '../../components/FeaturesPages/CaseworkerComponents/CaseworkerPortalContent'
import CaseworkerPortalHeader from '../../components/FeaturesPages/CaseworkerComponents/CaseworkerPortalHeader'
import CaseworkerPortalCards from '../../components/FeaturesPages/CaseworkerComponents/CaseworkerPortalCards'
import CaseworkerDailyWorkflow from '../../components/FeaturesPages/CaseworkerComponents/CaseworkerDailyWorkflow'
import CaseworkerPortalFaqHeader from '../../components/FeaturesPages/CaseworkerComponents/CaseworkerPortalFaqHeader'
import CaseworkerPortalFaqs from '../../components/FeaturesPages/CaseworkerComponents/CaseworkerPortalFaqs'
import CaseworkerPortalCta from '../../components/FeaturesPages/CaseworkerComponents/CaseworkerPortalCta'

const CaseWorkerPortal = () => {
  return (
    <div>
      <CaseworkerPortalHero />
      <CaseworkerPortalContent />
      <CaseworkerDailyWorkflow />
      <CaseworkerPortalHeader />
      <CaseworkerPortalCards />
      <CaseworkerPortalFaqHeader />
      <CaseworkerPortalFaqs />
      <CaseworkerPortalCta />
    </div>
  )
}

export default CaseWorkerPortal