import { FormCheckbox, FormInput, FormLabel, FormSelect, FormTextarea } from "@/lib/components/formElements";

export type WorkshopFormValues = {
  day: string;
  name: string;
  prop: string;
  instructor: string;
  date: string;
  startTime: string;
  endTime: string;
  level: string;
  location: string;
  description: string;
  cancelled: boolean;
  cancelledNotes: string;
};

type WorkshopFormProps = {
  value: WorkshopFormValues;
  onChange: (field: keyof WorkshopFormValues, value: string | boolean) => void;
  showAdminFields?: boolean;
};

const WorkshopForm = ({ value, onChange, showAdminFields = false }: WorkshopFormProps) => {
  const update = (field: keyof WorkshopFormValues) => (event: { target: { value: string } }) => onChange(field, event.target.value);

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <FormLabel>
        Workshop name <span className="text-danger">*</span>
        <FormInput required maxLength={120} value={value.name} onChange={update("name")} />
      </FormLabel>
      <FormLabel>
        Prop / category <span className="text-danger">*</span>
        <FormInput required maxLength={80} value={value.prop} onChange={update("prop")} />
      </FormLabel>
      <FormLabel>
        Instructor
        <FormInput maxLength={120} value={value.instructor} onChange={update("instructor")} />
      </FormLabel>
      {showAdminFields && (
        <FormLabel>
          Day label (optional)
          <FormInput value={value.day} onChange={update("day")} />
        </FormLabel>
      )}
      <FormLabel>
        Date <span className="text-danger">*</span>
        <FormInput required type="date" value={value.date} onChange={update("date")} />
      </FormLabel>
      <FormLabel>
        Starts <span className="text-danger">*</span>
        <FormInput required type="time" value={value.startTime} onChange={update("startTime")} />
      </FormLabel>
      <FormLabel>
        Ends <span className="text-danger">*</span>
        <FormInput required type="time" value={value.endTime} onChange={update("endTime")} />
      </FormLabel>
      <FormLabel>
        Level <span className="text-danger">*</span>
        <FormSelect required value={value.level} onChange={update("level")}>
          <option value="">Select a level</option>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </FormSelect>
      </FormLabel>
      <FormLabel>
        Location <span className="text-danger">*</span>
        <FormInput required maxLength={120} value={value.location} onChange={update("location")} />
      </FormLabel>
      <FormLabel className="sm:col-span-2">
        Description
        <FormTextarea rows={4} maxLength={2000} value={value.description} onChange={update("description")} />
      </FormLabel>
      {showAdminFields && (
        <>
          <label className="flex items-center gap-3 text-sm font-bold text-ink dark:text-ink sm:col-span-2">
            <FormCheckbox checked={value.cancelled} onChange={(event) => onChange("cancelled", event.target.checked)} />
            Cancelled
          </label>
          {value.cancelled && (
            <FormLabel className="sm:col-span-2">
              Cancellation notes
              <FormTextarea rows={2} value={value.cancelledNotes} onChange={update("cancelledNotes")} />
            </FormLabel>
          )}
        </>
      )}
    </div>
  );
};

export default WorkshopForm;
