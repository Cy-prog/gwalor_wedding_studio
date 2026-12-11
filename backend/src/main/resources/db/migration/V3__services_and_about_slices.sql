ALTER TABLE services ADD COLUMN image_url TEXT;
ALTER TABLE services ADD COLUMN short_description TEXT;
ALTER TABLE services ADD COLUMN short_description_hi TEXT;
ALTER TABLE services ADD COLUMN sample_photos_json TEXT NOT NULL DEFAULT '[]';
ALTER TABLE services ADD COLUMN sample_video_url TEXT;

UPDATE services SET
  image_url = 'https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?auto=format&fit=crop&w=900&q=80',
  short_description = 'Editorial storytelling across every wedding ritual.',
  short_description_hi = 'हर विवाह रस्म की कहानी-आधारित फ़ोटोग्राफ़ी।',
  sample_photos_json = '["https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80"]'
WHERE slug = 'wedding-photography';

UPDATE services SET
  image_url = 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80',
  short_description = 'Clear, respectful portraits of family and elders.',
  short_description_hi = 'परिवार और बुजुर्गों के स्पष्ट पारंपरिक पोर्ट्रेट।',
  sample_photos_json = '["https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1595407753234-0882f1e77954?auto=format&fit=crop&w=800&q=80"]'
WHERE slug = 'traditional-photography';

UPDATE services SET
  image_url = 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80',
  short_description = 'Unposed laughter, happy tears, and real moments.',
  short_description_hi = 'बिना पोज़ के सच्ची हँसी और भावनाओं के पल।',
  sample_photos_json = '["https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?auto=format&fit=crop&w=800&q=80"]'
WHERE slug = 'candid-photography';

UPDATE services SET
  image_url = 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80',
  short_description = 'Heartfelt films woven with family voices and music.',
  short_description_hi = 'परिवार की आवाज़ और संगीत से सजी सिनेमाई फ़िल्म।',
  sample_photos_json = '["https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80"]',
  sample_video_url = 'https://www.youtube.com/watch?v=ysz5S6PUM-U'
WHERE slug = 'wedding-cinematography';

UPDATE services SET
  image_url = 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
  short_description = 'Complete ceremony video so no blessing is missed.',
  short_description_hi = 'हर रस्म और आशीर्वाद की पूर्ण वीडियो रिकॉर्डिंग।',
  sample_photos_json = '["https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80"]'
WHERE slug = 'traditional-videography';

UPDATE services SET
  image_url = 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80',
  short_description = 'Relaxed couple portraits in golden-hour light.',
  short_description_hi = 'सुनहरी शाम में सहज और आत्मीय कपल पोर्ट्रेट।',
  sample_photos_json = '["https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80"]'
WHERE slug = 'pre-wedding-photography';

UPDATE services SET
  image_url = 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
  short_description = 'Poetic short pre-wedding films before the big week.',
  short_description_hi = 'शादी से पहले आपकी कहानी पर आधारित शॉर्ट फ़िल्म।',
  sample_photos_json = '["https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80"]',
  sample_video_url = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
WHERE slug = 'pre-wedding-cinematography';

UPDATE services SET
  image_url = 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=80',
  short_description = 'Aerial views of baraat processions and venues.',
  short_description_hi = 'बारात और वेन्यू के भव्य एरियल दृश्य।',
  sample_photos_json = '["https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80"]'
WHERE slug = 'drone-photography-videography';

UPDATE services SET
  image_url = 'https://images.unsplash.com/photo-1595407753234-0882f1e77954?auto=format&fit=crop&w=900&q=80',
  short_description = 'Handcrafted lay-flat albums built as heirlooms.',
  short_description_hi = 'पीढ़ियों तक सहेजने योग्य प्रीमियम वेडिंग एल्बम।',
  sample_photos_json = '["https://images.unsplash.com/photo-1595407753234-0882f1e77954?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80"]'
WHERE slug = 'wedding-albums';

UPDATE services SET
  image_url = 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80',
  short_description = 'Quick-turnaround reels ready to share with family.',
  short_description_hi = 'परिवार के साथ तुरंत साझा करने के लिए शॉर्ट रील्स।',
  sample_photos_json = '["https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1595407753234-0882f1e77954?auto=format&fit=crop&w=800&q=80"]'
WHERE slug = 'instagram-reels-highlights';

ALTER TABLE about_content ADD COLUMN hero_image_url TEXT;
ALTER TABLE about_content ADD COLUMN tagline TEXT;
ALTER TABLE about_content ADD COLUMN tagline_hi TEXT;
ALTER TABLE about_content ADD COLUMN why_title TEXT;
ALTER TABLE about_content ADD COLUMN why_title_hi TEXT;
ALTER TABLE about_content ADD COLUMN why_body TEXT;
ALTER TABLE about_content ADD COLUMN why_body_hi TEXT;
ALTER TABLE about_content ADD COLUMN story_slices_json TEXT NOT NULL DEFAULT '[]';
ALTER TABLE about_content ADD COLUMN closing_line TEXT;
ALTER TABLE about_content ADD COLUMN closing_line_hi TEXT;

UPDATE about_content SET
  hero_image_url = 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80',
  tagline = '[Tagline placeholder] Calm, heartfelt wedding storytelling in Gwalior.',
  tagline_hi = '[टैगलाइन प्लेसहोल्डर] ग्वालियर में सहज और आत्मीय वेडिंग स्टोरीटेलिंग।',
  why_title = 'Why We Love What We Do',
  why_title_hi = 'हम यह काम क्यों करते हैं',
  why_body = '[Placeholder] Long after the mandap flowers fade, photographs and films are what bring your family back to the warmth of those days. We focus on quiet glances, proud parents, and real laughter that feel honest every time you look back.',
  why_body_hi = '[प्लेसहोल्डर] मंडप के फूल मुरझाने के बाद भी तस्वीरें और फ़िल्में परिवार को उन खूबसूरत दिनों की गर्माहट लौटाती हैं। हम सच्ची मुस्कान, माता-पिता के गर्व और अनकहे पलों को संजोते हैं।',
  story_slices_json = '[{"id":"slice-1","title":"How We Started","titleHi":"हमारी शुरुआत","text":"[Agency story goes here — How we started] Born in Gwalior with a love for unhurried, family-centred photography, our small studio grew alongside local families who wanted memories without camera stress.","textHi":"[एजेंसी की कहानी — हमारी शुरुआत] ग्वालियर में सहज और पारिवारिक फ़ोटोग्राफ़ी के प्यार के साथ हमारी शुरुआत हुई, ताकि परिवार बिना किसी तनाव के हर रस्म का आनंद ले सकें।","imageUrl":"https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?auto=format&fit=crop&w=1000&q=80","imageAlt":"Wedding ritual captured gently during ceremony"},{"id":"slice-2","title":"How We Work","titleHi":"हमारी कार्यशैली","text":"[Agency story goes here — How we work] Before the wedding week begins, we sit with your family to understand every ritual and timing. On the day, we blend in quietly so elders and couples feel completely at ease.","textHi":"[एजेंसी की कहानी — कार्यशैली] शादी से पहले हम परिवार के साथ हर रस्म और समय की योजना समझते हैं, और समारोह में शांत रहकर सहजता से काम करते हैं।","imageUrl":"https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=80","imageAlt":"Couple walking calmly during golden hour portraits"},{"id":"slice-3","title":"What We Promise","titleHi":"हमारा वादा","text":"[Agency story goes here — What we promise] Clear package communication, warm natural colours that never look dated, and punctual delivery you can count on from enquiry to printed album.","textHi":"[एजेंसी की कहानी — हमारा वादा] स्पष्ट संवाद, सदाबहार प्राकृतिक रंग और पूछताछ से लेकर एल्बम डिलीवरी तक समयबद्ध सेवा।","imageUrl":"https://images.unsplash.com/photo-1595407753234-0882f1e77954?auto=format&fit=crop&w=1000&q=80","imageAlt":"Traditional mehendi and wedding keepsake details"}]',
  closing_line = '[Closing placeholder] Planning a celebration in Gwalior or nearby? Let us sit down over a cup of tea and plan your wedding story.',
  closing_line_hi = '[समापन प्लेसहोल्डर] ग्वालियर या आसपास शादी की योजना बना रहे हैं? आइए, साथ बैठकर आपकी शादी की कहानी की योजना बनाएं।'
WHERE id = 1;
