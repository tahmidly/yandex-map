"use client";

interface LanguageSelectorProps {
    currentLang: string;
    onLanguageChange: (lang: string) => void;
}

export default function LanguageSelector({
    currentLang,
    onLanguageChange,
}: LanguageSelectorProps) {
    const languages = [
        { code: "en", label: "EN" },
        { code: "ru", label: "RU" },
    ];

    return (
        <div className="flex gap-1 bg-white rounded-lg shadow-sm p-1 border border-gray-200">
            {languages.map((lang) => (
                <button
                    key={lang.code}
                    onClick={() => onLanguageChange(lang.code)}
                    className={`
            px-3 py-1 text-xs font-bold rounded-md transition-colors
            ${currentLang === lang.code
                            ? "bg-blue-600 text-white"
                            : "text-gray-600 hover:bg-gray-100"
                        }
          `}
                >
                    {lang.label}
                </button>
            ))}
        </div>
    );
}
