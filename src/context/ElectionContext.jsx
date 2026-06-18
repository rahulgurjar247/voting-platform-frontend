import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getPolls, getPollById, createPoll, castVote as castVoteApi, deletePoll as apiDeletePoll, updatePoll as updatePollApi } from '../api/pollApi';

const ElectionContext = createContext();

export const useElection = () => useContext(ElectionContext);

export const ElectionProvider = ({ children }) => {
  const [elections, setElections] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchElections = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getPolls();
      // Map API fields to frontend expected fields where necessary
      const formattedElections = data.map(poll => ({
        ...poll,
        id: poll._id, // map _id to id
      }));
      setElections(formattedElections);
    } catch (error) {
      console.error('Failed to fetch elections:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchElections();
  }, [fetchElections]);

  const getActiveElections = () => elections.filter(e => e.status === 'Active');

  const getElectionById = (id) => elections.find(e => e.id === id || e._id === id);
  const getElectionByIdLocal = getElectionById;

  const castVote = async (electionId, candidateName) => {
    try {
      await castVoteApi(electionId, candidateName);
      // Refresh elections
      await fetchElections();
      return { success: true };
    } catch (error) {
      console.error('Vote failed:', error);
      return { success: false, message: error.response?.data?.message || 'Vote failed' };
    }
  };

  const addElection = async (electionData) => {
    try {
      await createPoll(electionData);
      await fetchElections();
      return { success: true };
    } catch (error) {
      console.error('Failed to create election:', error);
      return { success: false, message: error.response?.data?.message || 'Creation failed' };
    }
  };

  const deleteElection = async (id) => {
    try {
      await apiDeletePoll(id);
      setElections(elections.filter((e) => e.id !== id && e._id !== id));
      return { success: true };
    } catch (error) {
      console.error('Failed to delete election:', error);
      return { success: false, message: error.response?.data?.message || 'Failed to delete election' };
    }
  };

  const editElection = async (id, electionData) => {
    try {
      await updatePollApi(id, electionData);
      await fetchElections();
      return { success: true };
    } catch (error) {
      console.error('Failed to update election:', error);
      return { success: false, message: error.response?.data?.message || 'Update failed' };
    }
  };

  return (
    <ElectionContext.Provider value={{
      elections,
      loading,
      getActiveElections,
      getElectionById,
      getElectionByIdLocal,
      castVote,
      addElection,
      deleteElection,
      editElection,
      refreshElections: fetchElections
    }}>
      {children}
    </ElectionContext.Provider>
  );
};
