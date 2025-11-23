"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

export default function Error({ error, reset }) {
  const params = useParams();
  const locale = params.locale || 'en';

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="text-6xl mb-6">❌</div>
        <h1 className="text-3xl font-bold text-primary-900 mb-4">
          {locale === 'es' ? 'Algo salió mal' : 'Something went wrong'}
        </h1>
        <p className="text-primary-600 mb-8">
          {locale === 'es'
            ? 'Ocurrió un error al cargar la información del país.'
            : 'There was an error loading the country information.'}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => reset()}
            className="btn-primary"
          >
            {locale === 'es' ? 'Intentar de nuevo' : 'Try again'}
          </button>
          <Link href={`/${locale}/countries`} className="btn-secondary">
            {locale === 'es' ? 'Volver a países' : 'Back to countries'}
          </Link>
        </div>
      </div>
    </div>
  );
}

