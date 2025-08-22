import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Create a Category',
        href: '/categories/create',
    },
];

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        description: '',
    });
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault(); // Prevent default form submission
        post(route('categories.store'), {
            onSuccess: () => {
                // Optionally redirect or show a success message
            },
            onError: (errors) => {
                // Handle errors if needed
                console.error(errors);
            },
        }); 
    }
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Categories" />
            <div className='m-4'>
                <form onSubmit={handleSubmit} className='space-y-4'>
                    <div>
                        <Label htmlFor="name">
                            Category Name
                        </Label>
                        <Input placeholder='Enter category name' type="text" id="name" name="name" value={data.name} onChange={(e) => setData('name', e.target.value)} />
                    </div>
                    <div>
                        <Label htmlFor="description">
                            Description
                        </Label>
                        <Input placeholder='Enter category description' type="text" id="description" name="description" value={data.description} onChange={(e) => setData('description', e.target.value)}/>
                    </div>
                    <Button disabled={processing} type='submit'>Add category</Button>
                </form>
            </div>
        </AppLayout>
    );
}
