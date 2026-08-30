import React, { useEffect, useState } from "react";
import {
  DragDropContext,
  Droppable,
  Draggable,
  type DropResult,
} from "@hello-pangea/dnd";
import {
  getOpportunities,
  updateOpportunity,
  type Opportunity,
  type OpportunityStage,
} from "../services/opportunityApi";

const STAGES: { key: OpportunityStage; label: string; color: string }[] = [
  { key: "QUALIFICATION", label: "Qualification", color: "bg-blue-50 border-blue-200 text-blue-700" },
  { key: "PROPOSAL", label: "Proposal", color: "bg-purple-50 border-purple-200 text-purple-700" },
  { key: "NEGOTIATION", label: "Negotiation", color: "bg-amber-50 border-amber-200 text-amber-700" },
  { key: "WON", label: "Closed Won", color: "bg-emerald-50 border-emerald-200 text-emerald-700" },
  { key: "LOST", label: "Closed Lost", color: "bg-rose-50 border-rose-200 text-rose-700" },
];

export default function Opportunities() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await getOpportunities();
      setOpportunities(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load opportunities");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDragEnd = async (result: DropResult) => {
    const { destination, source, draggableId } = result;

    // Dropped outside a column or in the exact same position
    if (!destination || (destination.droppableId === source.droppableId && destination.index === source.index)) {
      return;
    }

    const newStage = destination.droppableId as OpportunityStage;

    // Optimistic UI update
    setOpportunities((prev) =>
      prev.map((opp) => (opp.id === draggableId ? { ...opp, stage: newStage } : opp))
    );

    try {
      await updateOpportunity(draggableId, { stage: newStage });
    } catch (err) {
      setError("Failed to update opportunity stage. Reverting...");
      loadData(); // Rollback on failure
    }
  };

  if (loading) return <div className="p-6 text-slate-500">Loading pipeline...</div>;

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Opportunities Kanban</h1>
          <p className="text-sm text-slate-500">Drag deals across stages to update your pipeline.</p>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
          {STAGES.map((stage) => {
            const stageDeals = opportunities.filter((o) => o.stage === stage.key);
            const stageTotal = stageDeals.reduce((sum, item) => sum + Number(item.value || 0), 0);

            return (
              <Droppable key={stage.key} droppableId={stage.key}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`flex flex-col rounded-xl border bg-slate-50/50 p-3 transition-colors ${
                      snapshot.isDraggingOver ? "bg-indigo-50/40 border-indigo-300" : "border-slate-200"
                    }`}
                  >
                    {/* Stage Header */}
                    <div className="mb-3 flex items-center justify-between border-b border-slate-200 pb-2">
                      <span className={`rounded-md px-2 py-0.5 text-xs font-semibold ${stage.color}`}>
                        {stage.label} ({stageDeals.length})
                      </span>
                      <span className="text-xs font-bold text-slate-600">
                        ₦{stageTotal.toLocaleString()}
                      </span>
                    </div>

                    {/* Cards Container */}
                    <div className="flex-1 space-y-3 min-h-[400px]">
                      {stageDeals.map((opp, index) => (
                        <Draggable key={opp.id} draggableId={opp.id} index={index}>
                          {(dragProvided, dragSnapshot) => (
                            <div
                              ref={dragProvided.innerRef}
                              {...dragProvided.draggableProps}
                              {...dragProvided.dragHandleProps}
                              className={`rounded-lg border bg-white p-3.5 shadow-sm transition-all hover:shadow-md ${
                                dragSnapshot.isDragging ? "rotate-2 shadow-lg ring-2 ring-indigo-500" : "border-slate-200"
                              }`}
                            >
                              <h4 className="text-sm font-semibold text-slate-900">{opp.title}</h4>
                              <p className="mt-1 text-xs text-slate-500">
                                {opp.customer?.companyName || "No Customer Assigned"}
                              </p>
                              
                              <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2">
                                <span className="text-sm font-bold text-slate-800">
                                  ₦{Number(opp.value).toLocaleString()}
                                </span>
                                <span className="text-xs font-medium text-slate-400">
                                  {opp.probability}% win prob.
                                </span>
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  </div>
                )}
              </Droppable>
            );
          })}
        </div>
      </DragDropContext>
    </div>
  );
}