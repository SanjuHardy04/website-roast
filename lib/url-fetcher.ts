import * as cheerio from 'cheerio';

export async function fetchAndExtractText(url: string) {
  try {
    // Basic validation
    const parsedUrl = new URL(url);
    if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
      throw new Error('Invalid protocol');
    }
    
    // Block localhost and common private IPs (IPv4 + IPv6)
    const host = parsedUrl.hostname;
    const ipv6Localhost = host === '[::1]' || host === '::1' || host === '[0:0:0:0:0:0:0:1]';
    const ipv4Localhost = host === 'localhost' || host === '127.0.0.1';
    const privateRange = host.startsWith('192.168.') || host.startsWith('10.') || host.match(/^172\.(1[6-9]|2[0-9]|3[0-1])\./);
    const ipv6Private = host.startsWith('fd') || host.startsWith('fc') || host === '::1';

    if (ipv4Localhost || ipv6Localhost || privateRange || ipv6Private) {
      throw new Error('Private IPs not allowed');
    }

    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; RoastMyPageBot/1.0; +http://roastmypage.com)',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5',
      },
      signal: AbortSignal.timeout(10000), // 10 second timeout
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch: ${response.status} ${response.statusText}`);
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    // Remove noise
    $('script, style, noscript, nav, footer, header, svg, img, iframe, .cookie-banner').remove();

    const title = $('title').text().trim();
    const metaDescription = $('meta[name="description"]').attr('content')?.trim() || '';

    // Extract readable text (paragraphs, headings, lists)
    let textContent = $('body').text();
    
    // Clean up whitespace
    textContent = textContent.replace(/\s+/g, ' ').trim();

    return {
      title,
      metaDescription,
      text: textContent,
      wordCount: textContent.split(/\s+/).length,
      success: true,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || 'Failed to extract text from URL',
    };
  }
}
