import { player, officialAdmin, legendAdmin, users } from '../data/mock.js';

/**
 * Get the currently logged-in player
 */
export async function getCurrentUser() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(player), 300);
  });
}

/**
 * Get an admin profile by ID
 */
export async function getAdminProfile(adminId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (adminId === officialAdmin.id) resolve(officialAdmin);
      else if (adminId === legendAdmin.id) resolve(legendAdmin);
      else reject(new Error('Admin not found'));
    }, 300);
  });
}

/**
 * Follow or unfollow a user (simulated)
 */
export async function toggleFollow(targetId, isFollowing) {
  return new Promise((resolve) => {
    setTimeout(() => {
      // In real backend, we'd insert/delete a follow record
      resolve(!isFollowing);
    }, 400);
  });
}
