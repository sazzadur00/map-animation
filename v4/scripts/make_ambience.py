import numpy as np, wave, struct, sys
# Usage: make_ambience.py [output.wav] [duration_seconds]
# Cue times below are the v3 Maginot baseline; retime pops/whooshes/drums to the new beat sheet.
sr=44100; dur=float(sys.argv[2]) if len(sys.argv)>2 else 18.4; n=int(sr*dur); t=np.arange(n)/sr
rng=np.random.default_rng(7)
# soft wind: filtered noise
noise=rng.standard_normal(n); wind=np.convolve(noise,np.ones(900)/900,mode='same')*2.2
audio=wind*0.05
def add(sig,start,gain=1.0):
    i=int(start*sr); j=min(n,i+len(sig)); audio[i:j]+=sig[:j-i]*gain
def drum(f=68,d=0.45):
    tt=np.arange(int(sr*d))/sr; return np.sin(2*np.pi*f*tt)*np.exp(-tt*9)*0.9
def whoosh(d=0.7):
    tt=np.arange(int(sr*d))/sr; nz=rng.standard_normal(len(tt))
    sm=np.convolve(nz,np.ones(160)/160,mode='same')*3
    return sm*np.sin(np.pi*tt/d)**2*0.35
def pop(d=0.12):
    tt=np.arange(int(sr*d))/sr; return np.sin(2*np.pi*620*tt)*np.exp(-tt*38)*0.5
for s in [0.5,5.2,7.85,10.85,12.85]: add(pop(),s,0.7)   # icon pops
for s in [3.7,6.3,9.5,12.0,14.6]: add(whoosh(),s,0.8)                                  # arrows/fly
for s in [5.15,8.15,11.2,13.2,16.7]: add(drum(),s,0.65)                        # beats
audio=np.clip(audio,-0.95,0.95)
with wave.open(sys.argv[1] if len(sys.argv)>1 else 'ambience.wav','wb') as w:
    w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr)
    w.writeframes(struct.pack('<%dh'%n,*(audio*32767).astype(np.int16)))
print('ambience written')
