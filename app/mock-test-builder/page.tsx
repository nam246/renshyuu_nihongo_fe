import PageHeader from '@/components/featured/page-header';
import { AddMockTestForm } from '../../components/form/add-mock-test-form';

const MockTestBuilderPage = () => {
	return (
		<div className='space-y-6'>
			<PageHeader
				title='Thêm bài kiểm tra'
				description='Tạo bài kiểm tra mô phỏng mới để kiểm tra kiến thức'
			/>

			<AddMockTestForm />
		</div>
	);
};

export default MockTestBuilderPage;
