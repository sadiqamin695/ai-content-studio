import { useForm } from 'react-hook-form';
import {
  DEFAULT_SETTINGS,
  LENGTH_OPTIONS,
  TONE_OPTIONS,
} from '../constants/settingsOptions';
import { validateTopic } from '../utils/settingsValidation';

const inputClassName =
  'w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm transition placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:bg-slate-50';

const selectClassName =
  'w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:bg-slate-50';

function SettingsForm({ onSubmit, isLoading = false }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: DEFAULT_SETTINGS,
  });

  const topicErrorId = 'settings-topic-error';

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      noValidate
    >
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Blog Idea Settings</h2>
        <p className="mt-1 text-sm text-slate-500">
          Enter a topic and choose how you want the idea generated.
        </p>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="settings-topic" className="block text-sm font-medium text-slate-700">
          Topic
        </label>
        <input
          id="settings-topic"
          type="text"
          placeholder="e.g. remote work productivity tips"
          className={inputClassName}
          disabled={isLoading}
          aria-invalid={Boolean(errors.topic)}
          aria-describedby={errors.topic ? topicErrorId : undefined}
          {...register('topic', {
            validate: (value) => validateTopic(value) ?? true,
          })}
        />
        {errors.topic && (
          <p id={topicErrorId} className="text-xs text-red-600" role="alert">
            {errors.topic.message}
          </p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="settings-tone" className="block text-sm font-medium text-slate-700">
            Tone
          </label>
          <select
            id="settings-tone"
            className={selectClassName}
            disabled={isLoading}
            {...register('tone')}
          >
            {TONE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="settings-length" className="block text-sm font-medium text-slate-700">
            Length
          </label>
          <select
            id="settings-length"
            className={selectClassName}
            disabled={isLoading}
            {...register('length')}
          >
            {LENGTH_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="submit"
          disabled={isLoading}
          className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-indigo-400"
        >
          {isLoading ? 'Generating...' : 'Generate Ideas'}
        </button>
      </div>
    </form>
  );
}

export default SettingsForm;
