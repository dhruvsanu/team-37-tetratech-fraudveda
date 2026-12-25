// Run with node --test test_reels.js
const test = require('node:test');
const assert = require('node:assert/strict');
const {platform, assess, caption} = require('./extension/watch.js');

test('restrict checks to supported HTTPS routes', () => {
  assert.equal(platform(new URL('https://www.instagram.com/reels/')), 'Instagram');
  assert.equal(platform(new URL('https://instagram.com/reel/xyz/')), 'Instagram');
  assert.equal(platform(new URL('https://youtube.com/shorts/abc-12')), 'YouTube');
  for (const url of ['https://instagram.com/direct/inbox/', 'https://instagram.com.example.org/reels/', 'https://youtube.com/watch?v=x', 'http://instagram.com/reels/']) {
    assert.equal(platform(new URL(url)), null);
  }
});

test('demo admission offer needs a payment signal for a high warning', () => {
  assert.equal(assess('100% seat assurance').title, 'Seat promise');
  assert.equal(assess('100% seat assurance! Pay ₹5,000').high, true);
  assert.equal(assess('Fraud warning: guaranteed admission, pay 5000').high, false);
  assert.equal(assess('Exam registration fee').high, false);
});

test('financial, credential and missing captions', () => {
  assert.equal(assess('Double your money! Send INR 500').high, true);
  assert.equal(assess('Share your OTP now').high, true);
  assert.equal(assess('Never share your OTP').high, false);
  assert.equal(assess(' ').title, 'Caption unavailable');
});

test('visible caption changes and ambiguous containers', () => {
  global.innerWidth = 800;
  global.innerHeight = 600;
  const line = {innerText: 'First caption', closest: () => null,
    getBoundingClientRect: () => ({left:0, top:0, bottom:10, right:50})};
  const videos = [{}];
  const parentElement = {matches: () => false, querySelectorAll: s => s === 'video' ? videos : [line]};
  const video = {parentElement, closest: () => parentElement};
  assert.equal(caption(video, 'Instagram'), 'First caption');
  line.innerText = 'Second caption';
  assert.equal(caption(video, 'YouTube'), 'Second caption');
  videos.push({});
  assert.equal(caption(video, 'Instagram'), '');
});
