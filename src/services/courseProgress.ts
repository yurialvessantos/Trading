import { User } from '@supabase/supabase-js';
import { supabase } from './supabaseClient';

export interface AulaProgresso {
  aula_id: string;
  visto: boolean;
  gostei: boolean | null;
}

const getAuthenticatedUser = async (): Promise<User> => {
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) {
    throw new Error('Usuário não autenticado');
  }
  return user;
};

export const courseProgressService = {
  async marcarComoVisto(aulaId: string, visto: boolean = true) {
    try {
      const user = await getAuthenticatedUser();
      
      // First try to update
      const { data: updateData, error: updateError } = await supabase
        .from('aula_progresso')
        .update({ visto })
        .eq('usuario_id', user.id)
        .eq('aula_id', aulaId);

      if (updateError && updateError.code === 'PGRST116') {
        // If record doesn't exist, insert it
        const { data: insertData, error: insertError } = await supabase
          .from('aula_progresso')
          .insert([{
            usuario_id: user.id,
            aula_id: aulaId,
            visto,
            usuario_email: user.email
          }]);

        if (insertError) {
          console.error('Erro ao inserir progresso:', insertError);
          throw new Error('Não foi possível salvar o progresso');
        }
        return insertData;
      } 
      
      if (updateError) {
        console.error('Erro ao atualizar progresso:', updateError);
        throw new Error('Não foi possível atualizar o progresso');
      }

      return updateData;
    } catch (error) {
      console.error('Erro ao marcar como visto:', error);
      throw error;
    }
  },

  async marcarGostei(aulaId: string, gostei: boolean | null) {
    try {
      const user = await getAuthenticatedUser();
      
      // First try to update
      const { data: updateData, error: updateError } = await supabase
        .from('aula_progresso')
        .update({ gostei })
        .eq('usuario_id', user.id)
        .eq('aula_id', aulaId);

      if (updateError && updateError.code === 'PGRST116') {
        // If record doesn't exist, insert it
        const { data: insertData, error: insertError } = await supabase
          .from('aula_progresso')
          .insert([{
            usuario_id: user.id,
            aula_id: aulaId,
            gostei,
            usuario_email: user.email,
            visto: false
          }]);

        if (insertError) {
          console.error('Erro ao inserir progresso:', insertError);
          throw new Error('Não foi possível salvar o progresso');
        }
        return insertData;
      } 
      
      if (updateError) {
        console.error('Erro ao atualizar progresso:', updateError);
        throw new Error('Não foi possível atualizar o progresso');
      }

      return updateData;
    } catch (error) {
      console.error('Erro ao marcar gostei:', error);
      throw error;
    }
  },

  async getProgresso(aulaId: string): Promise<AulaProgresso | null> {
    try {
      const user = await getAuthenticatedUser();

      const { data, error } = await supabase
        .from('aula_progresso')
        .select('visto, gostei')
        .eq('usuario_id', user.id)
        .eq('aula_id', aulaId)
        .maybeSingle();

      if (error) {
        if (error.code === 'PGRST116') {
          // Record not found, return default values
          return { aula_id: aulaId, visto: false, gostei: null };
        }
        console.error('Erro ao carregar progresso:', error);
        throw new Error('Não foi possível carregar o progresso');
      }

      return data ? { ...data, aula_id: aulaId } : { aula_id: aulaId, visto: false, gostei: null };
    } catch (error) {
      console.error('Erro ao carregar progresso:', error);
      return null;
    }
  },

  async getProgressoEmLote(aulaIds: string[]): Promise<Record<string, boolean>> {
    try {
      const user = await getAuthenticatedUser();
      
      // If no IDs provided, return empty object
      if (!aulaIds.length) return {};

      const { data, error } = await supabase
        .from('aula_progresso')
        .select('aula_id, visto')
        .eq('usuario_id', user.id)
        .in('aula_id', aulaIds);

      if (error) {
        console.error('Erro ao carregar progresso em lote:', error);
        throw new Error('Não foi possível carregar o progresso das aulas');
      }

      // Convert results array to key-value object with default values
      const result = aulaIds.reduce<Record<string, boolean>>((acc, aulaId) => {
        acc[aulaId] = false; // Default value
        return acc;
      }, {});

      // Update with actual values from database
      (data || []).forEach((item: { aula_id: string; visto: boolean }) => {
        result[item.aula_id] = item.visto;
      });

      return result;
    } catch (error) {
      console.error('Erro ao carregar progresso em lote:', error);
      throw error;
    }
  }
};
