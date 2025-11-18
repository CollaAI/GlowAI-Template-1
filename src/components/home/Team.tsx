import { useState, useEffect } from 'react';
import type { TeamMember } from '../../types';
import { companyService } from '../../services/apiService';
// import { Star } from 'lucide-react';

interface TeamMemberExtended extends TeamMember {
  specialties?: string[];
}

const Team = () => {
  const [team, setTeam] = useState<TeamMemberExtended[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTeam = async () => {
      try {
        const company = await companyService.getCompanyInfo();
        if (company?.team) {
          setTeam(company.team as TeamMemberExtended[]);
        }
      } catch (error) {
        console.error('Error loading team:', error);
      } finally {
        setLoading(false);
      }
    };

    loadTeam();
  }, []);

  if (loading) {
    return (
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Nossa Equipe
            </h2>
            <p className="text-lg text-gray-600">
              Conheça os profissionais que tornam a RenovaLux especial
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-200 h-64 rounded-lg mb-4"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded mb-4"></div>
                <div className="h-20 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Nossa Equipe
          </h2>
          <p className="text-lg text-gray-600">
            Conheça os profissionais que tornam a RenovaLux especial
          </p>
        </div>

        <div className={`grid grid-cols-1 ${team.length === 1 ? 'justify-center' : team.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'} gap-8 ${team.length < 3 ? 'max-w-4xl mx-auto' : ''}`}>
          {team.map((member) => (
            <div key={member.id} className="text-center">
              <div className="mb-4">
                <img
                  src={member.photo}
                  alt={member.name}
                  className="w-48 h-48 mx-auto rounded-full object-cover shadow-lg"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-1">
                {member.name}
              </h3>
              <p className="text-primary-600 font-medium mb-3">
                {member.role}
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                {member.description}
              </p>
              {member.specialties && member.specialties.length > 0 && (
                <div className="mt-4">
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Especialidades:</h4>
                  <div className="flex flex-wrap justify-center gap-1">
                    {member.specialties.slice(0, 3).map((specialty, index) => (
                      <span
                        key={index}
                        className="inline-block bg-primary-100 text-primary-800 text-xs px-2 py-1 rounded-full"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;