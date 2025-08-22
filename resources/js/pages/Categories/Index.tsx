import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { Megaphone } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Categories',
        href: '/categories',
    },
];

interface Category {
    id: number;
    name: string;
    description: string;
}

interface pageProps {
    flash: {
        success?: string;
        error?: string;
    };
    categories: Category[];
}


export default function Index() {
    const { categories, flash } = usePage().props as pageProps;

    const { processing, delete: destroy} = useForm();

    const handleDelete = (id: number, name: string) => {
        if (confirm(`Are you sure you want to delete the category: ${name}?`)) {
            destroy(route('categories.destroy', id), {
                onSuccess: () => {
                    // Optionally show a success message or perform additional actions
                },
                onError: (errors) => {
                    // Handle errors if needed
                    console.error(errors);
                },
            });
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Categories" />
            <div className='m-4'>
                <Link href={route('categories.create')} className="mb-4 inline-block">
                    <Button>Add new category</Button>
                </Link>
            </div>
            <div>
                {flash.success && (
                    <Alert variant="destructive">
                        <Megaphone />
                        <AlertTitle>Notification!</AlertTitle>
                        <AlertDescription>
                            {flash.success}
                        </AlertDescription>
                    </Alert>
                )}
            </div>
            {categories.length > 0 && (
                <div className='m-4'>
                    <Table>
                        <TableCaption>A list of categories.</TableCaption>
                        <TableHeader>
                            <TableRow>
                            <TableHead className="w-[100px]">Id</TableHead>
                            <TableHead>Name</TableHead>
                            <TableHead>Descrition</TableHead>
                            <TableHead className="text-center">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {categories.map((category) => (
                                <TableRow key={category.id}>
                                    <TableCell className="font-medium">{category.id}</TableCell>
                                    <TableCell>{category.name}</TableCell>
                                    <TableCell>{category.description}</TableCell>
                                    <TableCell className="text-center space-x-2">
                                        <Link href={route('categories.edit', category.id)}>
                                            <Button size="sm" className='bg-slate-600 hover:bg-slate-700'>Edit</Button>
                                        </Link>
                                        <Button
                                            variant="destructive"
                                            size="sm"
                                            disabled={processing}
                                            onClick={() => handleDelete(category.id, category.name)}
                                            className='bg-red-500 hover:bg-red-700'
                                        >
                                            Delete
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))} 
                        </TableBody>
                        </Table>
                </div>
            )}
        </AppLayout>
    );
}
