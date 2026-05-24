"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FaArrowRight } from "react-icons/fa";

export default function page() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Dummy cart state for demo (empty array)
  const [cart, setCart] = useState([]);

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);
const articlesData = [
  {
    id: 1,
    href: "/article",
    category: "guide",
    image:
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    alt: "Installation rubans LED",
    tagText: "GUIDE PRATIQUE",
    tagBg: "bg-green-100",
    tagColor: "text-green-800",
    date: "15 juin 2025",
    time: "8 min",
    title: "Guide complet : Installation des rubans LED",
    description:
      "Tout ce que vous devez savoir pour installer vos rubans LED comme un professionnel",
  },
  {
    id: 2,
    href: "/article",
    category: "tendance",
    image:
      "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    alt: "Tendances LED 2025",
    tagText: "TENDANCE 2025",
    tagBg: "bg-orange-100",
    tagColor: "text-orange-600",
    date: "10 juin 2025",
    time: "6 min",
    title: "Tendances LED 2025 : Ce qui va marquer l'année",
    description:
      "Découvrez les innovations LED qui vont transformer vos espaces de vie",
  },
  {
    id: 3,
    href: "/article",
    category: "inspiration",
    image:
      "https://images.unsplash.com/photo-1600210492493-0946911123ea?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    alt: "Décoration intérieure",
    tagText: "INSPIRATION",
    tagBg: "bg-blue-100",
    tagColor: "text-blue-700",
    date: "5 juin 2025",
    time: "5 min",
    title: "5 idées pour intégrer les LED dans votre déco",
    description:
      "Des solutions créatives pour illuminer votre intérieur avec style",
  },
  {
    id: 4,
    href: "/article",
    category: "technique",
    image:
      "https://images.unsplash.com/photo-1600566752229-250ed79470c8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    alt: "Économie d'énergie",
    tagText: "TECHNIQUE",
    tagBg: "bg-purple-100",
    tagColor: "text-purple-700",
    date: "1 juin 2025",
    time: "7 min",
    title: "Réduisez votre facture avec les LED",
    description:
      "Analyse comparative montrant les économies réalisables avec l'éclairage LED",
    hidden: true,
  },
  {
    id: 5,
    href: "/article",
    category: "guide",
    image:
      "https://images.unsplash.com/photo-1581094794320-c811e0b50a84?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    alt: "Éclairage commercial",
    tagText: "GUIDE PRATIQUE",
    tagBg: "bg-green-100",
    tagColor: "text-green-800",
    date: "28 mai 2025",
    time: "10 min",
    title: "Guide de l'éclairage commercial LED",
    description: "Optimisez vos espaces professionnels avec nos solutions LED",
    hidden: true,
  },
  {
    id: 6,
    href: "/article",
    category: "inspiration",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    alt: "Éclairage extérieur",
    tagText: "INSPIRATION",
    tagBg: "bg-blue-100",
    tagColor: "text-blue-700",
    date: "22 mai 2025",
    time: "6 min",
    title: "10 idées pour illuminer votre jardin avec des LED",
    description: "Transformez vos espaces extérieurs avec ces solutions lumineuses",
    hidden: true,
  },
];
  return (
    <div className="bg-[#f8f5f0]">
      {/* NAVBAR */}
     

      {/* MAIN CONTENT */}
      <main className="container max-w-4xl mx-auto px-4  py-8 mt-[80px]">
        {/* Article Header */}
        <header className="mb-8">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#f0f7f1] text-[#2e6138]">
              GUIDE PRATIQUE
            </span>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#fdf2e9] text-[#ea6232]">
              TENDANCE 2025
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-[#2e6138] mb-4">
            Guide complet : Installation et utilisation des rubans LED
          </h1>
          <div className="flex flex-wrap items-center text-gray-500 text-sm space-x-4">
            <span>Publié le 15 juin 2025</span>
            <span className="flex items-center">
              <i className="far fa-clock mr-1" />
              8 min de lecture
            </span>
            <span className="flex items-center">
              <i className="far fa-eye mr-1" />
              1.2K vues
            </span>
          </div>
        </header>

        {/* Featured Image */}
        <div className="mb-8 rounded-lg overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
            alt="Installation de rubans LED"
            width={1350}
            height={800}
            className="w-full h-auto object-cover rounded-lg"
            priority
          />
        </div>

        {/* Article Content */}
        <article className="bg-white p-6 md:p-8 rounded-lg shadow-sm mb-8">
          <p className="text-lg font-medium text-gray-700 mb-6 leading-relaxed">
            Les rubans LED sont devenus un élément incontournable de la décoration lumineuse moderne. Dans ce guide complet, nous vous expliquons comment choisir, installer et tirer le meilleur parti de vos rubans LED pour créer des ambiances uniques.
          </p>

          <h2 className="text-2xl font-bold text-[#2e6138] mt-10 mb-6">1. Choisir le bon ruban LED</h2>

          <p className="mb-6">
            Avant de commencer votre installation, il est crucial de sélectionner le ruban LED adapté à vos besoins :
          </p>

          <div className="my-6 p-4 bg-[#fef8f5] border-l-4 border-[#ea6232] rounded">
            <p className="font-semibold text-[#2e6138] flex items-center">
              <i className="fas fa-lightbulb text-[#ea6232] mr-2" />
              Notre conseil : Pour une installation intérieure standard, optez pour un ruban LED 24V RGB avec une densité de 60 LEDs/mètre.
            </p>
          </div>

          <h3 className="text-xl font-semibold text-[#2e6138] mt-8 mb-4">Les critères essentiels :</h3>

          <ul className="list-disc pl-6 mb-6 space-y-1 text-gray-700">
            <li>
              <strong>Tension :</strong> 12V ou 24V (nous recommandons 24V pour moins de chute de tension)
            </li>
            <li>
              <strong>Densité de LEDs :</strong> De 30 à 120 LEDs/mètre selon l'effet désiré
            </li>
            <li>
              <strong>Waterproof :</strong> IP20 pour intérieur, IP65 pour cuisine/salle de bain, IP67/IP68 pour extérieur
            </li>
            <li>
              <strong>Couleur :</strong> Blanc chaud/blanc froid ou RGB/RGBW pour plus de flexibilité
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-[#2e6138] mt-10 mb-6">2. Préparation de l'installation</h2>

          <p className="mb-6">
            Une bonne préparation est la clé d'une installation réussie. Voici les étapes à suivre :
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold text-[#2e6138] mb-2 flex items-center">
                <i className="fas fa-tools text-[#ea6232] mr-2" />
                Matériel nécessaire
              </h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Ruban LED</li>
                <li>• Alimentation adaptée</li>
                <li>• Contrôleur (pour LED RGB)</li>
                <li>• Connecteurs (optionnel)</li>
                <li>• Profilé aluminium (pour dissipation thermique)</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold text-[#2e6138] mb-2 flex items-center">
                <i className="fas fa-ruler-combined text-[#ea6232] mr-2" />
                Mesures importantes
              </h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Mesurez précisément les longueurs nécessaires</li>
                <li>• Prévoyez l'emplacement de l'alimentation</li>
                <li>• Repérez les points de découpe (tous les 5cm généralement)</li>
                <li>• Vérifiez l'accès à une prise électrique</li>
              </ul>
            </div>
          </div>

          <h3 className="text-xl font-semibold text-[#2e6138] mt-8 mb-4">Schéma d'installation typique :</h3>

          <div className="my-6 bg-gray-50 p-4 rounded-lg">
            <Image
              src="https://via.placeholder.com/800x400?text=Schéma+installation+LED"
              alt="Schéma d'installation ruban LED"
              width={800}
              height={400}
              className="w-full h-auto rounded"
            />
            <p className="text-center text-sm text-gray-500 mt-2">
              Schéma de connexion d'un ruban LED avec alimentation et contrôleur
            </p>
          </div>

          <h2 className="text-2xl font-bold text-[#2e6138] mt-10 mb-6">3. Installation pas à pas</h2>

          <p className="mb-6">
            Suivez ces étapes pour une installation professionnelle :
          </p>

          <ol className="list-decimal pl-6 my-4 space-y-3 text-gray-700">
            <li className="pl-2">
              <strong>Nettoyez la surface :</strong> Utilisez un chiffon et de l'alcool isopropylique pour une adhérence optimale
            </li>
            <li className="pl-2">
              <strong>Découpez le ruban :</strong> Uniquement aux emplacements prévus (marqués par des ciseaux)
            </li>
            <li className="pl-2">
              <strong>Fixez le ruban :</strong> Retirez le film protecteur de l'adhésif 3M et appuyez fermement
            </li>
            <li className="pl-2">
              <strong>Connectez l'alimentation :</strong> Respectez bien la polarité (+ et -)
            </li>
            <li className="pl-2">
              <strong>Testez l'installation :</strong> Avant de finaliser toute la pose
            </li>
          </ol>

          <div className="my-6 p-4 bg-red-50 border-l-4 border-red-500 rounded">
            <p className="font-semibold text-red-700 flex items-center">
              <i className="fas fa-exclamation-triangle text-red-500 mr-2" />
              Attention : Coupez toujours le courant avant toute manipulation électrique. Si vous n'êtes pas sûr de vous, faites appel à un professionnel.
            </p>
          </div>

          <h2 className="text-2xl font-bold text-[#2e6138] mt-10 mb-6">4. Nos conseils pour une utilisation optimale</h2>

          <p className="mb-6">
            Pour profiter pleinement de vos rubans LED et prolonger leur durée de vie :
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
            {[
              {
                icon: "fas fa-bolt",
                title: "Alimentation de qualité",
                desc: "Choisissez une alimentation avec 20% de puissance en plus que nécessaire pour éviter la surchauffe.",
              },
              {
                icon: "fas fa-thermometer-half",
                title: "Gestion thermique",
                desc: "Pour les installations intensives, utilisez des profilés aluminium pour dissiper la chaleur.",
              },
              {
                icon: "fas fa-palette",
                title: "Création d'ambiance",
                desc: "Avec les LED RGB, utilisez des tons chauds le soir pour un éclairage plus agréable.",
              },
              {
                icon: "fas fa-magic",
                title: "Effets lumineux",
                desc: "Les contrôleurs modernes permettent des effets dynamiques (fading, clignotement, etc.).",
              },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-8 h-8 bg-[#2e6138] rounded-full flex items-center justify-center text-white mr-3">
                    <i className={`${icon} text-sm`} />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-[#2e6138] mb-1">{title}</h3>
                  <p className="text-gray-600 text-sm">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-[#2e6138] mt-10 mb-6">5. Tendances 2025 pour les rubans LED</h2>

          <p className="mb-6">
            Découvrez les innovations qui vont marquer cette année :
          </p>

          <div className="my-6">
            <Image
              src="https://images.unsplash.com/photo-1600210491369-e753d80a41f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
              alt="Tendances LED 2025"
              width={1350}
              height={800}
              className="w-full h-auto rounded-lg"
            />
          </div>

          <ul className="my-4 space-y-2 text-gray-700">
            {[
              {
                icon: "fas fa-chevron-right",
                text: (
                  <>
                    <strong>LED intelligentes :</strong> Contrôle via smartphone et intégration avec les assistants vocaux
                  </>
                ),
              },
              {
                icon: "fas fa-chevron-right",
                text: (
                  <>
                    <strong>RGB+W :</strong> Combinaison de couleurs RGB avec un blanc pur pour plus de flexibilité
                  </>
                ),
              },
              {
                icon: "fas fa-chevron-right",
                text: (
                  <>
                    <strong>Miniaturisation :</strong> Rubans de plus en plus fins pour des installations discrètes
                  </>
                ),
              },
              {
                icon: "fas fa-chevron-right",
                text: (
                  <>
                    <strong>Éclairage biométrique :</strong> Adaptation automatique à l'heure de la journée
                  </>
                ),
              },
            ].map(({ icon, text }, i) => (
              <li key={i} className="flex items-start">
                <i className={`${icon} text-[#ea6232] mt-1 mr-2`} />
                <span>{text}</span>
              </li>
            ))}
          </ul>

          <div className="my-8 p-6 rounded-lg border border-[#2e6138]/20 bg-[#2e6138]/5">
            <h3 className="text-lg font-semibold text-[#2e6138] mb-3">Besoin d’aide ?</h3>
            <p className="text-gray-700">
              N’hésitez pas à contacter notre service client ou consulter nos autres guides pour plus d’informations.
            </p>
          </div>
          
        </article>
        
      </main>
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 px-4 md:px-32 gap-8 mb-8 ">
          {articlesData.map(
            ({
              id,
              href,
              image,
              alt,
              tagText,
              tagBg,
              tagColor,
              date,
              time,
              title,
              description,
              category,
            }) => (
              <Link
                key={id}
                href={href}
                className="bg-white rounded-lg overflow-hidden shadow-md transform transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                aria-label={title}
                data-category={category}
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={image}
                    alt={alt}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-105"
                    sizes="(max-width: 768px) 100vw,
                          (max-width: 1200px) 50vw,
                          33vw"
                  />
                  <div className="absolute top-2 left-2">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${tagBg} ${tagColor}`}
                    >
                      {tagText}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center text-gray-500 text-sm mb-3 space-x-2">
                    <span>{date}</span>
                    <span>•</span>
                    <span>{time}</span>
                  </div>
                  <h3 className="text-xl font-bold text-green-900 mb-3">
                    {title}
                  </h3>
                  <p className="text-gray-600 mb-4">{description}</p>
                  <div className="flex items-center text-sm text-green-900 font-medium">
                    Lire l'article <FaArrowRight className="ml-2" />
                  </div>
                </div>
              </Link>
            )
          )}
        </div>
     
    </div>
  );
}
