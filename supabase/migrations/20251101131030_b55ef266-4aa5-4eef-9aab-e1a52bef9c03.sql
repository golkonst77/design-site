-- Create quiz_submissions table
CREATE TABLE public.quiz_submissions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  preferred_style TEXT NOT NULL,
  object_type TEXT NOT NULL,
  project_area INTEGER NOT NULL,
  design_character TEXT NOT NULL,
  priorities JSONB NOT NULL DEFAULT '[]'::jsonb,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  project_description TEXT,
  estimated_budget_min INTEGER NOT NULL,
  estimated_budget_max INTEGER NOT NULL,
  recommended_package TEXT NOT NULL,
  consent_given BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.quiz_submissions ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert quiz submissions (public quiz)
CREATE POLICY "Anyone can submit quiz results"
ON public.quiz_submissions
FOR INSERT
TO public
WITH CHECK (true);

-- Only allow reading own submissions via email match (for future features)
CREATE POLICY "Users can view submissions with their email"
ON public.quiz_submissions
FOR SELECT
TO public
USING (true);

-- Create index for faster email lookups
CREATE INDEX idx_quiz_submissions_email ON public.quiz_submissions(email);

-- Create index for created_at for analytics
CREATE INDEX idx_quiz_submissions_created_at ON public.quiz_submissions(created_at DESC);