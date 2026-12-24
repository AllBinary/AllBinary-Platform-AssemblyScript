/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2011 AllBinary
 * 
 * By agreeing to this license you and any business entity you represent are
 * legally bound to the AllBinary Open License Version 1 legal agreement.
 * 
 * You may obtain the AllBinary Open License Version 1 legal agreement from
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository.
 * 
 * Created By: Travis Berthelot
 *  
 */
// Generated Code Do Not Modify
// package org.allbinary.media.audio
// import org.allbinary.thread.ARunnable
// import java.io.ByteArrayInputStream
// import java.io.InputStream
// import javax.microedition.media.Control
// import javax.microedition.media.MediaException
// import javax.microedition.media.PlayerListener
// import javax.sound.sampled.AudioInputStream
// import javax.sound.sampled.AudioSystem
// import javax.sound.sampled.Clip
// import javax.sound.sampled.FloatControl
// import javax.sound.sampled.LineEvent
// import javax.sound.sampled.LineListener
// import org.allbinary.logic.NullUtil
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.communication.log.PreLogUtil
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.thread.MusicThreadPool

@global export class PCClipWavPlayer extends BasicPlayer implements LineListener {

    jclassName(): string {
        return "org.allbinary.media.audio.PCClipWavPlayer";
    }
    logUtil: LogUtil | null = null;
    audioInputStream: AudioInputStream | null = null;
    clip: Clip | null = null;

    jfields_PCClipWavPlayer(): void {
    this.logUtil = LogUtil.getInstance();
    
    
    }
    

    jinit_PCClipWavPlayer_1(inputStream: JInputStream | null): PCClipWavPlayer {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicPlayer_0();
        this.jfields_PCClipWavPlayer();
        let audioInputStream: AudioInputStream | null = new AudioInputStream().jinit_AudioInputStream_3(new JByteArrayInputStream().jinit_JByteArrayInputStream_1(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_BYTE_ARRAY), NullAudioFormat.NULL_AUDIO_FORMAT, 0); if (JThrowable.pending !== null) return this;
        let clip: Clip | null = new NullClip().jinit_NullClip_0(); if (JThrowable.pending !== null) return this;
        do {
            { const jt = AudioSystem.getAudioInputStream(inputStream); if (JThrowable.pending !== null) break; audioInputStream = jt; }; if (JThrowable.pending !== null) break;
            { const jt = this.create(audioInputStream); if (JThrowable.pending !== null) break; clip = jt; }; if (JThrowable.pending !== null) break;
            if (clip == null) {
                { const jarg1 = this; const jarg2 = jnn(this.commonStrings).CONSTRUCTOR; const jarg3 = new JException().jinit_JException_0(); if (JThrowable.pending !== null) break; jnn(this.logUtil).put("Clip was null", jarg1, jarg2, jarg3); } if (JThrowable.pending !== null) break;
                { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); break; }
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.commonStrings!.CONSTRUCTOR, e); if (JThrowable.pending !== null) return this;
        } if (JThrowable.pending !== null) return this;
        this.audioInputStream = audioInputStream;
        this.clip = clip;
        return this;
    }
    

    close(): void {
        if (JThrowable.pending !== null) return;
        jnp<ThreadPool | null>(MusicThreadPool.getInstance()).runTask(new PCClipWavPlayer_Anon_close_1().jinit_PCClipWavPlayer_Anon_close_1_1(this)); if (JThrowable.pending !== null) return;
    }
    

    close2(): void {
        if (JThrowable.pending !== null) return;
        this.clip!.drain(); if (JThrowable.pending !== null) return;
        this.clip!.flush(); if (JThrowable.pending !== null) return;
        this.clip!.close(); if (JThrowable.pending !== null) return;
    }
    

    getContentType(): string | null {
        if (JThrowable.pending !== null) return null;
        return jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING;
    }
    

    start(): void {
        if (JThrowable.pending !== null) return;
        jnp<ThreadPool | null>(MusicThreadPool.getInstance()).runTask(new PCClipWavPlayer_Anon_start_1().jinit_PCClipWavPlayer_Anon_start_1_1(this)); if (JThrowable.pending !== null) return;
    }
    

    start2(): void {
        if (JThrowable.pending !== null) return;
        this.clip!.setFramePosition(0); if (JThrowable.pending !== null) return;
        this.clip!.loop(this.getLoopCount()); if (JThrowable.pending !== null) return;
        this.clip!.start(); if (JThrowable.pending !== null) return;
        super.start(); if (JThrowable.pending !== null) return;
    }
    

    create(audioInputStream: AudioInputStream | null): Clip | null {
        if (JThrowable.pending !== null) return null;
        let clip: Clip | null = AudioSystem.getClip(); if (JThrowable.pending !== null) return null;
        clip!.addLineListener(this); if (JThrowable.pending !== null) return null;
        clip!.open_1(audioInputStream); if (JThrowable.pending !== null) return null;
        return clip;
    }
    

    stop(): void {
        if (JThrowable.pending !== null) return;
        jnp<ThreadPool | null>(MusicThreadPool.getInstance()).runTask(new PCClipWavPlayer_Anon_stop_1().jinit_PCClipWavPlayer_Anon_stop_1_1(this)); if (JThrowable.pending !== null) return;
    }
    

    stop2(): void {
        if (JThrowable.pending !== null) return;
        this.clip!.stop(); if (JThrowable.pending !== null) return;
        super.stop(); if (JThrowable.pending !== null) return;
    }
    

    getControl(controlType: string | null): Control | null {
        if (JThrowable.pending !== null) return null;
        return new NullControl().jinit_NullControl_0();
    }
    

    getControls(): StaticArray<Control | null> | null {
        return changetype<StaticArray<Control | null> | null>(new StaticArray<Control | null>(0));
    }
    

    setVolume(leftVolume: i32, rightVolume: i32): void {
        if (JThrowable.pending !== null) return;
        this.setVolumeF(((<f32>(leftVolume))) / (<f32>100.0)); if (JThrowable.pending !== null) return;
    }
    

    getVolume(): f32 {
        if (JThrowable.pending !== null) return 0.0;
        let masterGainFloatControl: FloatControl | null = changetype<FloatControl | null>(this.clip!.getControl(FloatControl.Type!.MASTER_GAIN)); if (JThrowable.pending !== null) return 0.0;
        return (<f32>(JMath.pow((<f32>10.0), masterGainFloatControl!.getValue() / (<f32>20.0))));
    }
    

    setVolumeF(volume: f32): void {
        if (JThrowable.pending !== null) return;
        if (volume < (<f32>0.0) || volume > (<f32>1.0)) {
            { JThrowable.raise(new JIllegalArgumentException().jinit_JIllegalArgumentException_1(jstr("Volume: ") + jstr(volume))); return; }
        } if (JThrowable.pending !== null) return;
        let masterGainFloatControl: FloatControl | null = changetype<FloatControl | null>(this.clip!.getControl(FloatControl.Type!.MASTER_GAIN)); if (JThrowable.pending !== null) return;
        masterGainFloatControl!.setValue((<f32>20.0) * (<f32>(JMath.log10(volume)))); if (JThrowable.pending !== null) return;
    }
    

    getDuration(): i64 {
        if (JThrowable.pending !== null) return 0;
        return this.clip!.getMicrosecondLength() / (<i64>1000);
    }
    

    update(event: LineEvent | null): void {
        if (JThrowable.pending !== null) return;
        if (JObject.jequals(event!.getType(), LineEvent.Type!.STOP)) { if (JThrowable.pending !== null) return;
            let size: i32 = this.listenersList!.size(); if (JThrowable.pending !== null) return;
            for (let index: i32 = 0; index < size; index++) {
                let listener: PlayerListener | null = changetype<PlayerListener | null>(this.listenersList!.get(size)); if (JThrowable.pending !== null) return;
                listener!.playerUpdate(this, PlayerListener_JStatics.END_OF_MEDIA, null); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

@global export class PCClipWavPlayer_Anon_close_1 extends ARunnable {

    jclassName(): string {
        return "org.allbinary.media.audio.PCClipWavPlayer_Anon_close_1";
    }
    jouter: PCClipWavPlayer | null = null;

    jfields_PCClipWavPlayer_Anon_close_1(): void {
        
    }
        

        jinit_PCClipWavPlayer_Anon_close_1_1(jouter: PCClipWavPlayer | null): PCClipWavPlayer_Anon_close_1 {
            if (JThrowable.pending !== null) return this;
            super.jinit_ARunnable_0();
            this.jfields_PCClipWavPlayer_Anon_close_1();
            this.jouter = jouter;
            return this;
        }
        

        run(): void {
            if (JThrowable.pending !== null) return;
            do {
                jnn(this.jouter).close2(); if (JThrowable.pending !== null) break;
            } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
                let e: JException | null = changetype<JException | null>(JThrowable.take());
                PreLogUtil.putOE(this.jouter!.commonStrings!.EXCEPTION, this, this.jouter!.commonStrings!.PROCESS, e); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        }
}

@global export class PCClipWavPlayer_Anon_start_1 extends ARunnable {

    jclassName(): string {
        return "org.allbinary.media.audio.PCClipWavPlayer_Anon_start_1";
    }
    jouter: PCClipWavPlayer | null = null;

    jfields_PCClipWavPlayer_Anon_start_1(): void {
        
    }
        

        jinit_PCClipWavPlayer_Anon_start_1_1(jouter: PCClipWavPlayer | null): PCClipWavPlayer_Anon_start_1 {
            if (JThrowable.pending !== null) return this;
            super.jinit_ARunnable_0();
            this.jfields_PCClipWavPlayer_Anon_start_1();
            this.jouter = jouter;
            return this;
        }
        

        run(): void {
            if (JThrowable.pending !== null) return;
            do {
                jnn(this.jouter).start2(); if (JThrowable.pending !== null) break;
            } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
                let e: JException | null = changetype<JException | null>(JThrowable.take());
                PreLogUtil.putOE(this.jouter!.commonStrings!.EXCEPTION, this, this.jouter!.commonStrings!.PROCESS, e); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        }
}

@global export class PCClipWavPlayer_Anon_stop_1 extends ARunnable {

    jclassName(): string {
        return "org.allbinary.media.audio.PCClipWavPlayer_Anon_stop_1";
    }
    jouter: PCClipWavPlayer | null = null;

    jfields_PCClipWavPlayer_Anon_stop_1(): void {
        
    }
        

        jinit_PCClipWavPlayer_Anon_stop_1_1(jouter: PCClipWavPlayer | null): PCClipWavPlayer_Anon_stop_1 {
            if (JThrowable.pending !== null) return this;
            super.jinit_ARunnable_0();
            this.jfields_PCClipWavPlayer_Anon_stop_1();
            this.jouter = jouter;
            return this;
        }
        

        run(): void {
            if (JThrowable.pending !== null) return;
            do {
                jnn(this.jouter).stop2(); if (JThrowable.pending !== null) break;
            } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
                let e: JException | null = changetype<JException | null>(JThrowable.take());
                PreLogUtil.putOE(this.jouter!.commonStrings!.EXCEPTION, this, this.jouter!.commonStrings!.PROCESS, e); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        }
}

