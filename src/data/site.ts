// Replace both contact values before the site goes live.
const whatsappNumber = '917629998601'; // country code + number, digits only
const email = 'hornbillbyteshelp@gmail.com';

const firstMessage = 'Hi Hornbill Bytes, I run a ';

export const site = {
	name: 'Hornbill Bytes',
	title: 'Hornbill Bytes: websites, chatbots and agents for small businesses',
	description:
		'We build websites, chatbots and agents for clinics, bakeries, salons and home businesses.',
	salonDemoUrl: 'https://salon-service.hornbillbytes.workers.dev',
	email,
	whatsappUrl: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(firstMessage)}`,
};
