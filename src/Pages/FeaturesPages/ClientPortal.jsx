import React from 'react'
import ClientPortalHero from '../../components/FeaturesPages/ClientPortalComponents/ClientPortalHero'
import ClientPortalContent from '../../components/FeaturesPages/ClientPortalComponents/ClientPortalContent'
import ClientPortalDailyWorkflow from '../../components/FeaturesPages/ClientPortalComponents/ClientPortalDailyWorkflow'
import ClientPortalHeader from '../../components/FeaturesPages/ClientPortalComponents/ClientPortalHeader'
import ClientPortalCards from '../../components/FeaturesPages/ClientPortalComponents/ClientPortalCards'
import ClientPortalCta from '../../components/FeaturesPages/ClientPortalComponents/ClientPortalCta'
import ClientPortalFaqHeader from '../../components/FeaturesPages/ClientPortalComponents/ClientPortalFaqHeader'
import ClientPortalFaqs from '../../components/FeaturesPages/ClientPortalComponents/ClientPortalFaqs'


const ClientPortal = () => {
  return (
    <div>
      <ClientPortalHero />
      <ClientPortalContent />
      <ClientPortalDailyWorkflow />
      <ClientPortalHeader />
      <ClientPortalCards />
      <ClientPortalFaqHeader />
      <ClientPortalFaqs />
      <ClientPortalCta />
      
    </div>
  )
}

export default ClientPortal