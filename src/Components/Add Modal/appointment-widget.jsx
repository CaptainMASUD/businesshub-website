"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useSelector } from "react-redux"
import { X, Phone, MessageCircle, Calendar, Clock, User, Home, Send } from "lucide-react"

export function AppointmentWidget() {
  const { isDarkMode } = useSelector((state) => state.theme)
  const [isOpen, setIsOpen] = useState(false)
  const [showWelcomeModal, setShowWelcomeModal] = useState(false)
  const [showTargetAnimation, setShowTargetAnimation] = useState(false)
  const [formData, setFormData] = useState({
    clientName: "",
    address: "",
    phoneNo: "",
    meetingDate: "",
    meetingTime: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWelcomeModal(true)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  const handleBookNow = () => {
    setShowWelcomeModal(false)
    setIsOpen(true)
  }

  const handleNotNow = () => {
    setShowWelcomeModal(false)
    setTimeout(() => {
      setShowTargetAnimation(true)
      setTimeout(() => {
        setShowTargetAnimation(false)
      }, 3000)
    }, 500)
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.clientName,
          phone: formData.phoneNo,
          email: `${formData.clientName.trim().replace(/\s+/g, ".").toLowerCase() || "guest"}@appointment.businesshubbd.com`,
          projectType: "Appointment",
          subject: `Appointment Booking for ${formData.meetingDate} at ${formData.meetingTime}`,
          message: `Address: ${formData.address}\nSchedule: ${formData.meetingDate} ${formData.meetingTime}\nNote: ${formData.message || "No additional note"}`,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setShowSuccessModal(true)
        setFormData({
          clientName: "",
          address: "",
          phoneNo: "",
          meetingDate: "",
          meetingTime: "",
          message: "",
        })
      } else {
        throw new Error(data.message || "Failed to create appointment")
      }
    } catch (error) {
      console.error("Error creating appointment:", error)
      alert("দুঃখিত, অ্যাপয়েন্টমেন্ট বুক করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleSuccessModalClose = () => {
    setShowSuccessModal(false)
    setIsOpen(false)
  }

  const today = new Date().toISOString().split("T")[0]

  return (
    <>
      {/* Welcome Modal */}
      <AnimatePresence>
        {showWelcomeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Welcome Modal */}
            <motion.div
              className={`relative w-full max-w-md mx-4 ${
                isDarkMode ? "bg-gray-800" : "bg-white"
              } rounded-2xl shadow-2xl overflow-hidden`}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 text-white text-center">
                <motion.div
                  className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                >
                  <Calendar className="w-8 h-8 text-white" />
                </motion.div>
                <h2 className="text-2xl font-bold">পরামর্শ নিন</h2>
                <p className="text-blue-100 text-sm">আমাদের সাথে যোগাযোগ করুন</p>
              </div>

              {/* Content */}
              <div className="p-6 text-center">
                <h3 className={`text-lg font-semibold mb-3 ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                  আপনার ব্যবসার জন্য বিশেষজ্ঞ পরামর্শ নিন
                </h3>
                <p className={`text-sm mb-6 ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
                  আমাদের অভিজ্ঞ টিমের সাথে একটি অ্যাপয়েন্টমেন্ট বুক করুন এবং আপনার ব্যবসার সমাধান পান।
                </p>

                {/* Buttons */}
                <div className="flex space-x-3">
                  <motion.button
                    onClick={handleNotNow}
                    className={`flex-1 ${
                      isDarkMode
                        ? "bg-gray-700 hover:bg-gray-600 text-white"
                        : "bg-gray-200 hover:bg-gray-300 text-gray-800"
                    } px-4 py-3 rounded-lg font-semibold transition-all duration-200`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    এখন নয়
                  </motion.button>

                  <motion.button
                    onClick={handleBookNow}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-lg"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    বুক করুন
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Widget Button */}
      <motion.div
        className="fixed right-4 top-1/2 transform -translate-y-1/2 z-40"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 200 }}
      >
        <motion.button
          onClick={() => setIsOpen(true)}
          className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center group relative overflow-hidden"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          animate={{
            boxShadow: [
              "0 10px 30px rgba(59, 130, 246, 0.3)",
              "0 10px 40px rgba(59, 130, 246, 0.5)",
              "0 10px 30px rgba(59, 130, 246, 0.3)",
            ],
          }}
          transition={{
            boxShadow: {
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            },
          }}
        >
          <Calendar className="w-6 h-6 group-hover:scale-110 transition-transform duration-200" />

          {/* Pulse Animation */}
          <div className="absolute inset-0 rounded-full bg-white/20 animate-ping"></div>

          <AnimatePresence>
            {showTargetAnimation && (
              <motion.div
                className="absolute inset-0 rounded-full border-4 border-yellow-400"
                initial={{ scale: 1, opacity: 1 }}
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [1, 0.5, 1],
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 1,
                  repeat: 2,
                  ease: "easeInOut",
                }}
              />
            )}
          </AnimatePresence>

          {/* Tooltip */}
          <div className="absolute right-full mr-3 bg-gray-900 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
            অ্যাপয়েন্টমেন্ট বুক করুন
            <div className="absolute left-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-l-gray-900"></div>
          </div>
        </motion.button>

        <AnimatePresence>
          {showTargetAnimation && (
            <motion.div
              className="absolute right-full mr-4 top-1/2 transform -translate-y-1/2 bg-yellow-400 text-gray-900 px-3 py-2 rounded-lg text-sm whitespace-nowrap font-semibold shadow-lg"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.3 }}
            >
              <span className="hidden sm:inline">এখানে ক্লিক করে অ্যাপয়েন্টমেন্ট বুক করুন!</span>
              <span className="sm:hidden">অ্যাপয়েন্টমেন্ট বুক করুন!</span>
              <div className="absolute left-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-l-yellow-400"></div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Appointment Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />

            {/* Modal */}
            <motion.div
              className={`relative w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto ${
                isDarkMode ? "bg-gray-800" : "bg-white"
              } rounded-2xl shadow-2xl`}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold">অ্যাপয়েন্টমেন্ট বুক করুন</h2>
                    <p className="text-blue-100 text-sm">মিটিং এর জন্য সময় নির্ধারণ করুন</p>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 hover:bg-white/20 rounded-full transition-colors duration-200"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {/* Form */}
              <div className="p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Client Name */}
                  <div>
                    <label
                      className={`block text-sm font-medium mb-2 ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}
                    >
                      <User className="w-4 h-4 inline mr-2" />
                      ক্লায়েন্টের নাম *
                    </label>
                    <input
                      type="text"
                      name="clientName"
                      value={formData.clientName}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-4 py-3 rounded-lg border ${
                        isDarkMode
                          ? "bg-gray-700 border-gray-600 text-white focus:border-blue-500"
                          : "bg-white border-gray-300 text-gray-900 focus:border-blue-500"
                      } focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-200`}
                      placeholder="আপনার পূর্ণ নাম লিখুন"
                    />
                  </div>

                  {/* Address */}
                  <div>
                    <label
                      className={`block text-sm font-medium mb-2 ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}
                    >
                      <Home className="w-4 h-4 inline mr-2" />
                      ঠিকানা *
                    </label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                      rows={3}
                      className={`w-full px-4 py-3 rounded-lg border ${
                        isDarkMode
                          ? "bg-gray-700 border-gray-600 text-white focus:border-blue-500"
                          : "bg-white border-gray-300 text-gray-900 focus:border-blue-500"
                      } focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 resize-none`}
                      placeholder="আপনার সম্পূর্ণ ঠিকানা লিখুন"
                    />
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      className={`block text-sm font-medium mb-2 ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}
                    >
                      <Phone className="w-4 h-4 inline mr-2" />
                      ফোন নম্বর *
                    </label>
                    <input
                      type="tel"
                      name="phoneNo"
                      value={formData.phoneNo}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-4 py-3 rounded-lg border ${
                        isDarkMode
                          ? "bg-gray-700 border-gray-600 text-white focus:border-blue-500"
                          : "bg-white border-gray-300 text-gray-900 focus:border-blue-500"
                      } focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-200`}
                      placeholder="+880 1XXX-XXXXXX"
                    />
                  </div>

                  {/* Meeting Date and Time */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label
                        className={`block text-sm font-medium mb-2 ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}
                      >
                        <Calendar className="w-4 h-4 inline mr-2" />
                        মিটিং এর তারিখ *
                      </label>
                      <input
                        type="date"
                        name="meetingDate"
                        value={formData.meetingDate}
                        onChange={handleInputChange}
                        min={today}
                        required
                        className={`w-full px-4 py-3 rounded-lg border ${
                          isDarkMode
                            ? "bg-gray-700 border-gray-600 text-white focus:border-blue-500"
                            : "bg-white border-gray-300 text-gray-900 focus:border-blue-500"
                        } focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-200`}
                      />
                    </div>

                    <div>
                      <label
                        className={`block text-sm font-medium mb-2 ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}
                      >
                        <Clock className="w-4 h-4 inline mr-2" />
                        মিটিং এর সময় *
                      </label>
                      <select
                        name="meetingTime"
                        value={formData.meetingTime}
                        onChange={handleInputChange}
                        required
                        className={`w-full px-4 py-3 rounded-lg border ${
                          isDarkMode
                            ? "bg-gray-700 border-gray-600 text-white focus:border-blue-500"
                            : "bg-white border-gray-300 text-gray-900 focus:border-blue-500"
                        } focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-200`}
                      >
                        <option value="">সময় নির্বাচন করুন</option>
                        <option value="09:00">09:00 AM</option>
                        <option value="10:00">10:00 AM</option>
                        <option value="11:00">11:00 AM</option>
                        <option value="12:00">12:00 PM</option>
                        <option value="14:00">02:00 PM</option>
                        <option value="15:00">03:00 PM</option>
                        <option value="16:00">04:00 PM</option>
                        <option value="17:00">05:00 PM</option>
                      </select>
                    </div>
                  </div>

                  {/* Additional Message */}
                  <div>
                    <label
                      className={`block text-sm font-medium mb-2 ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}
                    >
                      <MessageCircle className="w-4 h-4 inline mr-2" />
                      অতিরিক্ত বার্তা
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={4}
                      className={`w-full px-4 py-3 rounded-lg border ${
                        isDarkMode
                          ? "bg-gray-700 border-gray-600 text-white focus:border-blue-500"
                          : "bg-white border-gray-300 text-gray-900 focus:border-blue-500"
                      } focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 resize-none`}
                      placeholder="মিটিং সম্পর্কে কোন বিশেষ তথ্য বা প্রয়োজনীয়তা থাকলে লিখুন..."
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="flex space-x-4">
                    <motion.button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      className={`flex-1 ${
                        isDarkMode
                          ? "bg-gray-700 hover:bg-gray-600 text-white"
                          : "bg-gray-200 hover:bg-gray-300 text-gray-800"
                      } px-6 py-3 rounded-lg font-semibold transition-all duration-200`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      disabled={isSubmitting}
                    >
                      বাতিল করুন
                    </motion.button>

                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                      whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                      whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                    >
                      <Send className="w-5 h-5" />
                      <span>{isSubmitting ? "বুক করা হচ্ছে..." : "অ্যাপয়েন্টমেন্ট বুক করুন"}</span>
                    </motion.button>
                  </div>
                </form>

                {/* Working Hours Info */}
                <div className={`mt-6 p-4 rounded-lg ${isDarkMode ? "bg-gray-700" : "bg-gray-50"}`}>
                  <h4 className={`font-semibold mb-2 ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                    <Clock className="w-4 h-4 inline mr-2" />
                    আমাদের কার্যসময়:
                  </h4>
                  <div className={`text-sm space-y-1 ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
                    <p>রবিবার - বৃহস্পতিবার: 9:00 AM - 6:00 PM</p>
                    <p>শুক্রবার: 9:00 AM - 5:00 PM</p>
                    <p>শনিবার: 10:00 AM - 4:00 PM</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccessModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center">
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Success Modal */}
            <motion.div
              className={`relative w-full max-w-md mx-4 ${
                isDarkMode ? "bg-gray-800" : "bg-white"
              } rounded-2xl shadow-2xl overflow-hidden`}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Success Header */}
              <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-4 text-white text-center">
                <motion.div
                  className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                >
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </motion.div>
                <h2 className="text-2xl font-bold">সফল!</h2>
                <p className="text-green-100 text-sm">অ্যাপয়েন্টমেন্ট বুক হয়েছে</p>
              </div>

              {/* Success Content */}
              <div className="p-6 text-center">
                <h3 className={`text-lg font-semibold mb-3 ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                  আপনার অ্যাপয়েন্টমেন্ট সফলভাবে বুক হয়েছে!
                </h3>
                <p className={`text-sm mb-6 ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
                  আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব এবং মিটিং এর বিস্তারিত জানাব।
                </p>

                {/* Success Button */}
                <motion.button
                  onClick={handleSuccessModalClose}
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-green-700 hover:to-emerald-700 transition-all duration-200 shadow-lg"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  ধন্যবাদ
                </motion.button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
