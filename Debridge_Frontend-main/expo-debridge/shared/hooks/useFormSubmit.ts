import { FormErrorToast } from '@/libs';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCallback } from 'react';
import { FieldValues, useForm, UseFormProps, UseFormReturn } from 'react-hook-form';
import { ZodSchema } from 'zod';

interface UseFormSubmitOptions<T extends FieldValues> extends Partial<UseFormProps<T>> {
	schema: ZodSchema;
	onValid: (data: T) => void;
	defaultErrMsg?: string;
}

export function useFormSubmit<T extends FieldValues>({
	schema,
	onValid,
	defaultErrMsg,
	...formOptions
}: UseFormSubmitOptions<T>) {
	const form = useForm<T>({
		resolver: zodResolver(schema),
		mode: 'onSubmit',
		reValidateMode: 'onSubmit',
		...formOptions,
	});

	const { handleSubmit, clearErrors, formState: { errors, isLoading } } = form;

	const onSubmit = useCallback(() => {
		clearErrors();
		handleSubmit(
			onValid,
			FormErrorToast(defaultErrMsg)
		)();
	}, [clearErrors, handleSubmit, onValid, defaultErrMsg]);

	return {
		...form,
		errors,
		isLoading,
		onSubmit,
	} as UseFormReturn<T> & { onSubmit: () => void; errors: typeof errors; isLoading: boolean };
}

export default useFormSubmit;
