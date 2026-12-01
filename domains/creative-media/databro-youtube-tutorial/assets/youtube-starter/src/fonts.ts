import { loadFont as loadJakarta } from '@remotion/google-fonts/PlusJakartaSans';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import { loadFont as loadMono } from '@remotion/google-fonts/JetBrainsMono';

loadJakarta('normal', { weights: ['600', '700', '800'], subsets: ['latin'] });
loadInter('normal', { weights: ['400', '500', '700'], subsets: ['latin'] });
loadInter('italic', { weights: ['400'], subsets: ['latin'] });
loadMono('normal', { weights: ['400', '500', '700'], subsets: ['latin'] });
