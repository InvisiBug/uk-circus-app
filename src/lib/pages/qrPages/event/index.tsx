import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAppContext } from "@/lib/context";

const SelectEventPage = () => {
  const { events, isLoadingEvents, setEvent } = useAppContext();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const eventId = searchParams.get("eventId");

  useEffect(() => {
    if (isLoadingEvents) return;

    if (eventId && events.some((event) => (event._id ?? event.id) === eventId)) {
      setEvent(eventId);
    }

    navigate("/home", { replace: true });
  }, [eventId, events, isLoadingEvents, navigate, setEvent]);

  return null;
};

export default SelectEventPage;
