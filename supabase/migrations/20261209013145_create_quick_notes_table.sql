CREATE TABLE public.quick_notes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL DEFAULT auth.uid()
        REFERENCES auth.users(id) ON DELETE CASCADE,
    note TEXT NOT NULL CHECK (length(trim(note)) > 0),
    category TEXT NOT NULL DEFAULT 'life' CHECK (category IN ('life', 'work')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_quick_notes_user_category
ON public.quick_notes (user_id, category);

ALTER TABLE public.quick_notes ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.quick_notes
FROM PUBLIC, anon, authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE
ON TABLE public.quick_notes TO authenticated;

CREATE POLICY "Users manage their own quick notes"
ON public.quick_notes
FOR ALL
TO authenticated
USING ((SELECT auth.uid()) = user_id)
WITH CHECK ((SELECT auth.uid()) = user_id); 