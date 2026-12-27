import SubmissionList from '@/components/admin/submission-list';

export default function AdminApplicationsPage() {
  return (
    <SubmissionList
      table="applications"
      title="Applications"
      description="Job applications sent through the careers pages"
    />
  );
}
