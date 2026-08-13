#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# STM32 + FreeRTOS 刷题网站 - 本地静态服务器（Python 标准库，零依赖）
# 启动方式（重要）：
#   本机 python/python3 命令是 Windows 商店存根（不可用），必须用 py 启动器：
#     py server.py            -> 端口 8080
#     py server.py 9090       -> 指定端口
#   浏览器打开 http://localhost:8080
import os
import sys
import http.server
import socketserver

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8080

# 非交互场景（管道/重定向/后台运行）下 stdout 使用 UTF-8，避免中文横幅乱码
# 交互控制台保持默认（Python 会自动适配控制台代码页）
if not sys.stdout.isatty() and hasattr(sys.stdout, 'reconfigure'):
    try:
        sys.stdout.reconfigure(encoding='utf-8')
    except Exception:
        pass

# 切换到脚本所在目录，确保静态文件根目录正确
os.chdir(os.path.dirname(os.path.abspath(__file__)))


class Handler(http.server.SimpleHTTPRequestHandler):
    # 为文本类资源指定 UTF-8，避免中文乱码
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        '.html': 'text/html; charset=utf-8',
        '.css': 'text/css; charset=utf-8',
        '.js': 'text/javascript; charset=utf-8',
        '.json': 'application/json; charset=utf-8',
        '.md': 'text/markdown; charset=utf-8',
        '.txt': 'text/plain; charset=utf-8',
    }


def main():
    try:
        with socketserver.ThreadingTCPServer(('', PORT), Handler) as httpd:
            print('==============================================', flush=True)
            print('  STM32 + FreeRTOS 刷题网站已启动 (Python)', flush=True)
            print(f'  浏览器打开: http://localhost:{PORT}', flush=True)
            print('  按 Ctrl+C 停止服务器', flush=True)
            print('==============================================', flush=True)
            httpd.serve_forever()
    except OSError as e:
        print(f'启动失败（端口 {PORT} 可能被占用）: {e}')
        print('可换端口重试，例如: py server.py 9090')
        sys.exit(1)


if __name__ == '__main__':
    main()
