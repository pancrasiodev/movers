<?php
header('Content-Type: text/plain');

$targetDir = __DIR__;
$tarFile = $targetDir . '/site_deploy.tar.gz';

echo "=== DEPLOYMENT UNPACK SCRIPT ===\n";

// 1. Move old WordPress files to _wp_backup if not already moved
$backupDir = dirname($targetDir) . '/public_html_wp_backup';
if (!is_dir($backupDir)) {
    @mkdir($backupDir, 0755, true);
}

$wpFiles = ['wp-config.php', 'wp-login.php', 'wp-settings.php', 'wp-load.php', 'wp-cron.php', 'wp-activate.php', 'wp-mail.php', 'wp-comments-post.php', 'wp-signup.php', 'wp-trackback.php', 'xmlrpc.php', 'wp-admin', 'wp-includes', 'wp-content'];

foreach ($wpFiles as $file) {
    $src = $targetDir . '/' . $file;
    $dst = $backupDir . '/' . $file;
    if (file_exists($src) && !file_exists($dst)) {
        @rename($src, $dst);
    }
}

// Rename WordPress index.php if it exists
if (file_exists($targetDir . '/index.php')) {
    $content = file_get_contents($targetDir . '/index.php', false, null, 0, 200);
    if (strpos($content, 'wp-blog-header') !== false || strpos($content, 'WordPress') !== false) {
        @rename($targetDir . '/index.php', $backupDir . '/index.php.bak');
        echo "Backed up old WordPress index.php\n";
    }
}

// 2. Remove any Windows backslash artifact files created by the earlier zip
$scanned = scandir($targetDir);
foreach ($scanned as $item) {
    if (strpos($item, '\\') !== false) {
        @unlink($targetDir . '/' . $item);
    }
}
echo "Cleaned any backslash artifacts.\n";

// 3. Extract site_deploy.tar.gz using PharData
if (file_exists($tarFile)) {
    try {
        echo "Extracting tar.gz...\n";
        $phar = new PharData($tarFile);
        $phar->extractTo($targetDir, null, true);
        echo "PharData extraction SUCCESS!\n";
        @unlink($tarFile);
    } catch (Exception $e) {
        echo "PharData error: " . $e->getMessage() . "\n";
        // fallback to system command if permitted
        $out = [];
        $ret = 0;
        @exec("tar -xzf " . escapeshellarg($tarFile) . " -C " . escapeshellarg($targetDir), $out, $ret);
        if ($ret === 0) {
            echo "tar command extraction SUCCESS!\n";
            @unlink($tarFile);
        } else {
            echo "tar command failed: " . implode("\n", $out) . "\n";
        }
    }
} else {
    echo "tar.gz not found yet at $tarFile\n";
}

// 4. Ensure .htaccess is configured for Next.js clean HTML URLs and DirectoryIndex
$htaccess = <<<EOT
DirectoryIndex index.html index.php

<IfModule mod_rewrite.c>
RewriteEngine On
RewriteBase /

# Force HTTPS
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# If exact HTML file exists, serve it
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_FILENAME}.html -f
RewriteRule ^(.*)$ $1.html [L]

# If directory requested without trailing slash and index.html exists
RewriteCond %{REQUEST_FILENAME} -d
RewriteCond %{REQUEST_FILENAME}/index.html -f
RewriteRule ^(.*)/$ $1/index.html [L]

</IfModule>

# Caching for static assets
<IfModule mod_expires.c>
ExpiresActive On
ExpiresByType image/jpg "access plus 1 year"
ExpiresByType image/jpeg "access plus 1 year"
ExpiresByType image/gif "access plus 1 year"
ExpiresByType image/png "access plus 1 year"
ExpiresByType image/webp "access plus 1 year"
ExpiresByType image/svg+xml "access plus 1 year"
ExpiresByType text/css "access plus 1 month"
ExpiresByType application/javascript "access plus 1 month"
</IfModule>
EOT;

file_put_contents($targetDir . '/.htaccess', $htaccess);
echo ".htaccess configured with DirectoryIndex index.html and clean route resolution.\n";
echo "=== FINISHED ===\n";
