import React, { useState, useRef } from 'react';
import { X, Image as ImageIcon, ArrowLeft, Check } from 'lucide-react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { postsAPI } from '../services/api';
import { toast } from '../hooks/use-toast';
import { useAuth } from '../context/AuthContext';

const CreatePostModal = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1); // 1: select, 2: edit, 3: caption
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [caption, setCaption] = useState('');
  const [location, setLocation] = useState('');
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);
  const { currentUser } = useAuth();

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setStep(2);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleNext = () => {
    if (step === 2) {
      setStep(3);
    }
  };

  const handleBack = () => {
    if (step === 3) {
      setStep(2);
    } else if (step === 2) {
      setStep(1);
      setSelectedImage(null);
      setImagePreview(null);
    }
  };

  const handleShare = async () => {
    if (selectedImage) {
      setUploading(true);
      try {
        const formData = new FormData();
        formData.append('image', selectedImage);
        formData.append('caption', caption);
        if (location) {
          formData.append('location', location);
        }
        
        await postsAPI.createPost(formData);
        toast({
          title: 'Post created!',
          description: 'Your post has been shared successfully.',
        });
        handleClose();
        // Reload page to show new post
        window.location.reload();
      } catch (error) {
        console.error('Failed to create post:', error);
        toast({
          title: 'Error',
          description: 'Failed to create post',
          variant: 'destructive',
        });
      } finally {
        setUploading(false);
      }
    }
  };

  const handleClose = () => {
    setStep(1);
    setSelectedImage(null);
    setImagePreview(null);
    setCaption('');
    setLocation('');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-3xl p-0 gap-0">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3">
          {step > 1 && (
            <button onClick={handleBack} className="text-gray-900 hover:text-gray-600">
              <ArrowLeft className="w-6 h-6" />
            </button>
          )}
          <DialogTitle className="flex-1 text-center font-semibold">
            {step === 1 && 'Create new post'}
            {step === 2 && 'Edit'}
            {step === 3 && 'Create new post'}
          </DialogTitle>
          {step === 2 && (
            <button
              onClick={handleNext}
              className="text-blue-500 font-semibold hover:text-blue-700"
            >
              Next
            </button>
          )}
          {step === 3 && (
            <button
              onClick={handleShare}
              disabled={uploading}
              className="text-blue-500 font-semibold hover:text-blue-700 disabled:opacity-50"
            >
              {uploading ? 'Sharing...' : 'Share'}
            </button>
          )}
        </div>

        {/* Content */}
        <div className="min-h-[400px]">
          {/* Step 1: Select Image */}
          {step === 1 && (
            <div className="flex flex-col items-center justify-center h-[500px] px-4">
              <ImageIcon className="w-24 h-24 text-gray-300 mb-4" strokeWidth={1} />
              <h3 className="text-xl font-light mb-6">Select photos to share</h3>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageSelect}
                className="hidden"
              />
              <Button
                onClick={() => fileInputRef.current?.click()}
                className="bg-blue-500 hover:bg-blue-600 text-white font-semibold"
              >
                Select from computer
              </Button>
            </div>
          )}

          {/* Step 2: Edit Image */}
          {step === 2 && imagePreview && (
            <div className="flex items-center justify-center h-[500px] bg-black">
              <img
                src={imagePreview}
                alt="Preview"
                className="max-h-full max-w-full object-contain"
              />
            </div>
          )}

          {/* Step 3: Add Caption */}
          {step === 3 && imagePreview && (
            <div className="flex h-[500px]">
              {/* Image Preview */}
              <div className="flex-1 bg-black flex items-center justify-center">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              {/* Caption Section */}
              <div className="w-80 border-l border-gray-200 flex flex-col">
                <div className="p-4 flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <img
                      src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop"
                      alt="Your profile"
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <span className="font-semibold text-sm">your_username</span>
                  </div>
                  
                  <Textarea
                    placeholder="Write a caption..."
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    className="w-full min-h-[150px] border-0 resize-none focus-visible:ring-0 focus-visible:ring-offset-0 p-0 text-sm"
                  />
                  
                  <div className="mt-4">
                    <input
                      type="text"
                      placeholder="Add location"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full text-sm outline-none border-b border-gray-200 pb-2"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CreatePostModal;