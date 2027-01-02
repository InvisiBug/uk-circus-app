import { FormCheckbox, FormInput, FormLabel, FormSelect, FormTextarea } from "@/lib/components/formElements";

export type WorkshopFormValues = {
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

  //? Protections for if workshop has a custom level, only appears using test data
  const standardLevels = ["Beginner", "Intermediate", "Advanced"];
  const currentLevel = value.level.trim();
  const matchingStandardLevel = standardLevels.find((level) => level.toLowerCase() === currentLevel.toLowerCase());
  const levelOptions = [...(currentLevel && !matchingStandardLevel ? [currentLevel] : []), ...standardLevels];
  const selectedLevel = matchingStandardLevel ?? currentLevel;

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
        <FormSelect required value={selectedLevel} onChange={update("level")}>
          <option value="">Select a level</option>
          {levelOptions.map((level) => (
            <option key={level.toLowerCase()} value={level}>
              {level}
            </option>
          ))}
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
