# Twitch VOD section fetch via HLS segments (yt-dlp fails on fMP4 VODs, e.g. OhnePixel 2952001871).
# usage: twitch_hls.py <vod_base_url> <variant: chunked|audio_only|720p60…> <from_s> <to_s> <out.mp4>  (base from `yt-dlp -v` m3u8 url)
import sys,urllib.request,os,subprocess,concurrent.futures as cf
B,var,a,b,out=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),sys.argv[5]
pl=urllib.request.urlopen(f'{B}/{var}/index-dvr.m3u8').read().decode().split('\n')
segs=[l for l in pl if l.endswith('.mp4') and not l.startswith('#')]
names=segs[a//10:(b+9)//10]
d=out+'.parts'; os.makedirs(d,exist_ok=True)
def get(n): 
    p=f'{d}/{n}'
    if not os.path.exists(p): urllib.request.urlretrieve(f'{B}/{var}/{n}',p)
    return p
urllib.request.urlretrieve(f'{B}/{var}/init-0.mp4',f'{d}/init.mp4')
with cf.ThreadPoolExecutor(8) as ex: paths=list(ex.map(get,names))
with open(out+'.raw.mp4','wb') as f:
    f.write(open(f'{d}/init.mp4','rb').read())
    for p in paths: f.write(open(p,'rb').read())
subprocess.run(['ffmpeg','-v','error','-y','-i',out+'.raw.mp4','-c','copy',out],check=True)
os.remove(out+'.raw.mp4'); subprocess.run(['rm','-rf',d])
print(out, a//10*10)
