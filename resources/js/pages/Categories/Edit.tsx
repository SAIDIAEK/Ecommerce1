import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import { CircleAlert } from 'lucide-react';

interface Category {
    id: number;
    name: string;
    description: string;
}

interface pageProps {
    category: Category;
}

export default function Edit( { category }: pageProps) {
    const { data, setData, put, processing, errors } = useForm({
        name: category.name,
        description: category.description,
    });
    const handleUpdate = (e: React.FormEvent) => {
        e.preventDefault(); // Prevent default form submission
        put(route('categories.update', category.id), {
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
        <AppLayout breadcrumbs={[{ title: category.name, href: `/categories/${category.id}/edit` }]}>
            <Head title="Categories" />
            <div className='m-4'>
                <form onSubmit={handleUpdate} className='space-y-4'>
                    {/* Display error */}

                    {Object.keys(errors).length > 0 && (
                        <Alert variant="default">
                            <CircleAlert />
                            <AlertTitle>Errors!</AlertTitle>
                            <AlertDescription>
                                <ul>
                                    {Object.entries(errors).map(([key, message]) => (
                                        <li key={key} className='text-red-500'>
                                            {message as String}
                                        </li>
                                    ))}
                                </ul>
                            </AlertDescription>
                        </Alert>
                    )}
                    <div className='gap-1.5'>
                        <Label htmlFor="name">
                            Category Name
                        </Label>
                        <Input placeholder='Enter category name' type="text" id="name" name="name" value={data.name} onChange={(e) => setData('name', e.target.value)} />
                    </div>
                    <div className='gap-1.5'>
                        <Label htmlFor="description">
                            Description
                        </Label>
                        <Input placeholder='Enter category description' type="text" id="description" name="description" value={data.description} onChange={(e) => setData('description', e.target.value)}/>
                    </div>
                    <Button disabled={processing} type='submit'>Update category</Button>
                </form>
            </div>
        </AppLayout>
    );
}
