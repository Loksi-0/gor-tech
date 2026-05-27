import AdminPageLayout from '@/layouts/AdminPageLayout'
import CmsPagePreview from '@/widgets/admin/cms/CmsPagePreview'
import EditCms from '@/widgets/admin/cms/EditCms'

const Cms = () => {
  return (
    <AdminPageLayout>
      <EditCms />
      <CmsPagePreview />
    </AdminPageLayout>
  )
}

export default Cms
