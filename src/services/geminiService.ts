// src/services/geminiService.ts
export interface DiseaseAnalysis {
  success: boolean;
  plant_type?: string;
  disease_name?: string;
  diseaseName?: string;
  confidence?: number | string;
  severity?: string;
  symptoms?: string[];
  treatments?: string[];
  preventions?: string[];
  organic_solutions?: string[];
  estimated_recovery?: string;
  solution?: string;
  additional_notes?: string;
}

export interface Language {
  code: string;
  name: string;
  nativeName: string;
}

export const getSupportedLanguages = (): Language[] => {
  return [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
    { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
    { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
    { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
    { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
    { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી' },
    { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' },
    { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
  ];
};

// Mock disease detection (you can replace this with actual Gemini API later)
export const analyzePlantDisease = async (
  imageUri: string,
  language: string = 'English'
): Promise<DiseaseAnalysis> => {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 2000));

  // Return mock data
  const mockDiseases = [
    {
      plant_type: 'Tomato',
      disease_name: 'Early Blight',
      confidence: 0.85,
      severity: 'Moderate',
      symptoms: [
        'Dark brown spots with concentric rings on lower leaves',
        'Yellowing of leaves around spots',
        'Premature leaf drop',
      ],
      treatments: [
        'Remove and destroy infected leaves immediately',
        'Apply copper-based fungicide every 7-10 days',
        'Ensure proper spacing between plants',
      ],
      preventions: [
        'Rotate crops every 2-3 years',
        'Use disease-resistant varieties',
        'Mulch around plants',
      ],
      organic_solutions: [
        'Neem oil spray',
        'Baking soda solution',
        'Compost tea application',
      ],
      estimated_recovery: '2-3 weeks with proper treatment',
      solution: 'Apply copper-based fungicide and remove infected leaves',
      additional_notes: 'Early detection is key',
    },
  ];

  return {
    success: true,
    ...mockDiseases[0],
  };
};