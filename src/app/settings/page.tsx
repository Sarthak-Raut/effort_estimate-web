import React from 'react';

export default function SettingsPage() {
  return (
    <div className="max-w-4xl mx-auto p-6 min-h-screen bg-gradient-to-br from-bg to-bg-dark">
      <h1 className="text-3xl font-bold mb-6 text-text">Settings</h1>
      
      <div className="space-y-6">
        <section className="bg-bg-light rounded-lg shadow-md border border-border p-6">
          <h2 className="text-xl font-semibold mb-4 text-text">Profile Settings</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Username
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring bg-bg text-text"
                placeholder="Enter your username"
              />
            </div>
          </div>
        </section>

        <section className="bg-bg-light rounded-lg shadow-md border border-border p-6">
          <h2 className="text-xl font-semibold mb-4 text-text">Chat Preferences</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-text">
                Enable notifications
              </span>
              <input type="checkbox" className="h-5 w-5 accent-primary" />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-text">
                Auto-save conversations
              </span>
              <input type="checkbox" className="h-5 w-5 accent-primary" />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

