
import React from 'react';
import { Modal } from '../ui/Modal';
import { POLICIES } from '../../constants';

type PolicyKey = keyof typeof POLICIES;

interface PolicyPageProps {
  policyKey: PolicyKey | null;
  onClose: () => void;
}

export const PolicyPage: React.FC<PolicyPageProps> = ({ policyKey, onClose }) => {
  if (!policyKey) return null;
  
  const policy = POLICIES[policyKey];

  return (
    <Modal isOpen={!!policyKey} onClose={onClose} title={policy.title}>
      <div className="prose max-w-none text-gray-700">
        <p>{policy.content}</p>
        {/* In a real app, this would be rich text or Markdown */}
      </div>
    </Modal>
  );
};
