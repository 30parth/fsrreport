import { Head, useForm } from '@inertiajs/react';
import { update } from '@/actions/App/Http/Controllers/NumberFormatController';
import InputLayout from '@/components/input-layout';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';

type NumberFormatSetting = {
    id: number;
    prefix: string | null;
    number: string;
    suffix: string | null;
};

type SettingFormData = {
    prefix: string;
    number: string;
    suffix: string;
};

type SettingEditProps = {
    setting: NumberFormatSetting;
};

export default function SettingEdit({ setting }: SettingEditProps) {
    const { data, setData, put, processing } = useForm<SettingFormData>({
        prefix: setting.prefix ?? '',
        number: setting.number ?? '',
        suffix: setting.suffix ?? '',
    });

    const preview = `${data.prefix}${data.number}${data.suffix}`;

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        put(update.url(setting.id));
    }

    return (
        <AppLayout>
            <Head title="FSR Number Settings" />
            <div className="p-4 sm:p-6">
                <Card className="max-w-2xl">
                    <CardHeader>
                        <CardTitle>FSR Number Format</CardTitle>
                        <CardDescription>
                            Configure the prefix, starting number, and suffix
                            used for FSR report numbers.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 gap-x-4 md:grid-cols-3">
                                <InputLayout
                                    className=""
                                    labelName="Prefix"
                                    type="text"
                                    value={data.prefix}
                                    placeholder="FSR"
                                    setData={(value) =>
                                        setData('prefix', value)
                                    }
                                />
                                <InputLayout
                                    className=""
                                    labelName="Number"
                                    type="text"
                                    value={data.number}
                                    placeholder="00174"
                                    isMandatory
                                    setData={(value) =>
                                        setData('number', value)
                                    }
                                />
                                <InputLayout
                                    className=""
                                    labelName="Suffix"
                                    type="text"
                                    value={data.suffix}
                                    placeholder="Suffix"
                                    setData={(value) =>
                                        setData('suffix', value)
                                    }
                                />
                            </div>

                            <div className="rounded-md bg-muted px-3 py-2 text-sm">
                                <span className="text-muted-foreground">
                                    Preview:{' '}
                                </span>
                                <span className="font-semibold">
                                    {preview || '-'}
                                </span>
                            </div>

                            <div className="flex justify-end">
                                <Button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full sm:w-auto"
                                >
                                    {processing ? 'Updating...' : 'Update'}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
