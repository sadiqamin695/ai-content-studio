import { useForm } from 'react-hook-form';
import { Loader2, Sparkles } from 'lucide-react';
import FormField from './ui/FormField';
import SelectField from './ui/SelectField';
import {
  CONTENT_TYPES,
  TONES,
  WRITING_STYLES,
  CONTENT_LENGTHS,
  DEFAULT_GENERATOR_SETTINGS,
} from '../constants/generatorOptions';

const textareaClassName =
  'w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm transition placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400';

function GeneratorSettingsForm({ onSubmit, isLoading = false }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: DEFAULT_GENERATOR_SETTINGS,
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      noValidate
    >
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Generator Settings
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Configure your topic and content preferences before generating.
        </p>
      </div>

      <div className="space-y-5">
        <FormField
          label="Topic"
          htmlFor="topic"
          error={errors.topic}
          hint="Describe what you want to write about."
        >
          <textarea
            id="topic"
            rows={4}
            placeholder="e.g. 10 productivity tips for remote developers"
            className={textareaClassName}
            disabled={isLoading}
            aria-invalid={Boolean(errors.topic)}
            {...register('topic', {
              required: 'Please enter a topic to generate content.',
              minLength: {
                value: 3,
                message: 'Topic must be at least 3 characters.',
              },
              maxLength: {
                value: 500,
                message: 'Topic must be 500 characters or fewer.',
              },
            })}
          />
        </FormField>

        <div className="grid gap-5 sm:grid-cols-2">
          <SelectField
            id="contentType"
            label="Content Type"
            options={CONTENT_TYPES}
            registration={register('contentType')}
            error={errors.contentType}
            disabled={isLoading}
          />

          <SelectField
            id="tone"
            label="Tone"
            options={TONES}
            registration={register('tone')}
            error={errors.tone}
            disabled={isLoading}
          />

          <SelectField
            id="writingStyle"
            label="Writing Style"
            options={WRITING_STYLES}
            registration={register('writingStyle')}
            error={errors.writingStyle}
            disabled={isLoading}
          />

          <SelectField
            id="contentLength"
            label="Content Length"
            options={CONTENT_LENGTHS}
            registration={register('contentLength')}
            error={errors.contentLength}
            disabled={isLoading}
          />
        </div>
      </div>

      <div className="mt-8 flex justify-end">
        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-indigo-400"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Generate Content
            </>
          )}
        </button>
      </div>
    </form>
  );
}

export default GeneratorSettingsForm;
