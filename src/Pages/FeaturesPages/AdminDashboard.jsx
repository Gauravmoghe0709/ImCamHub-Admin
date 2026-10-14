import React from 'react'
import AdminDashboardHero from '../../components/FeaturesPages/AdminDashboardpage/AdminDashboardHero'
import AdminDashboardIntro from '../../components/FeaturesPages/AdminDashboardpage/AdminDashboardIntro'
import AdminDashboardFeaturesHeader from '../../components/FeaturesPages/AdminDashboardpage/AdminDashboardFeaturesHeader'
import AdminDashboardFeatureCards from '../../components/FeaturesPages/AdminDashboardpage/AdminDashboardFeatureCards'
import AdminDashboardFaqHeader from '../../components/FeaturesPages/AdminDashboardpage/AdminDashboardFaqHeader'
import AdminDashboardFaqItems from '../../components/FeaturesPages/AdminDashboardpage/AdminDashboardFaqItems'
import AdminDashboardCta from '../../components/FeaturesPages/AdminDashboardpage/AdminDashboardCta'

const AdminDashboard = () => {
  return (
    <div>
      <AdminDashboardHero />
      <AdminDashboardIntro />
      <AdminDashboardFeaturesHeader />
      <AdminDashboardFeatureCards />
      <AdminDashboardFaqHeader />
      <AdminDashboardFaqItems />
      <AdminDashboardCta />
    </div>
  )
}

export default AdminDashboard