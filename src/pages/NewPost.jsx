import { useMutation, gql } from '@apollo/client'
import Header from '../components/layout/Header'
import Sidebar from '../components/layout/Sidebar'
import BottomNavigation from '../components/layout/BottomNavigation'
import NewPostForm from '../components/forms/NewPostForm'
import { ADD_FEED_POST } from '../../database/graphql/mutation/feed'
import { GET_FEED_BY_CATEGORY, GET_FEED } from '../../database/graphql/queries/feed'

function NewPost({ onNavigateToFeed }) {
  const [addFeedPost, { loading: savingPost }] = useMutation(ADD_FEED_POST, {
    // Nota: Removi refetchQueries porque o update manual já cuida disso de forma mais eficiente
    update: (cache, { data: { createFeed } }) => {
      // 1. Atualização do Feed Geral (Campo: allFeeds)
      try {
        const existingFeed = cache.readQuery({ query: GET_FEED });
        if (existingFeed?.allFeeds) {
          cache.writeQuery({
            query: GET_FEED,
            data: { allFeeds: [createFeed, ...existingFeed.allFeeds] }
          });
        }
      } catch (e) { console.warn("Cache do feed geral não iniciado."); }

      // 2. Atualização por Categoria (Campo: allFeeds com filtro)
      try {
        const categoryVars = { category: createFeed.category };
        const existingCat = cache.readQuery({ 
          query: GET_FEED_BY_CATEGORY, 
          variables: categoryVars 
        });

        if (existingCat?.allFeeds) {
          cache.writeQuery({
            query: GET_FEED_BY_CATEGORY,
            variables: categoryVars,
            data: { allFeeds: [createFeed, ...existingCat.allFeeds] }
          });
        }
      } catch (e) { console.warn("Cache da categoria não iniciado."); }
    }
  });

  const handleSubmit = async (formData) => {
    try {
      const formParams = {
        user: { id: "1", name: 'Pedro Mello' },
        time: parseInt(formData.tempo || 0) * 60,
        stats: {
          distance: (formData.distancia || "0") + ' KM',
          calories: (formData.calorias || "0") + ' Kcal',
          heartRate: (formData.bpm || "0") + ' BPM',
          pace: formData.ritmo || "0'00''/km"
        },
        category: formData.tipoTreino || "corrida",
        description: formData.descricao || "Sem descrição",
        timestamp: new Date().toISOString()
      };

      const { data } = await addFeedPost({ variables: formParams });
      if (data) onNavigateToFeed?.();
    } catch (error) {
      console.error('Erro ao salvar post:', error);
    }
  };

  const handleCancel = () => onNavigateToFeed?.();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar activeItem="feed" />
        <main className="flex-1 p-4 md:p-6 pb-20 md:pb-6">
          <div className="max-w-4xl mx-auto">
            <NewPostForm
              onSubmit={handleSubmit}
              onCancel={handleCancel}
              loading={savingPost}
            />
          </div>
        </main>
      </div>
      <BottomNavigation activeItem="feed" />
    </div>
  );
}

export default NewPost;