import SubmissionList from '@/components/admin/submission-list';

export default function AdminInquiriesPage() {
  return (
    <SubmissionList
      table="inquiries"
      title="Inquiries"
      description="Messages sent through the contact form"
    />
  );
}
