/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2025 AllBinary 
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
// import javax.sound.sampled.AudioFormat

@global export class NullAudioFormat extends JObject {

    jclassName(): string {
        return "org.allbinary.media.audio.NullAudioFormat";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullAudioFormat.jclinitDone) return;
        const jsaved = JThrowable.take(); NullAudioFormat.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullAudioFormat.jclinitDone = true;
        NullAudioFormat.jclinit_NULL_AUDIO_FORMAT(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_AUDIO_FORMAT: AudioFormat | null = null;
    static get NULL_AUDIO_FORMAT(): AudioFormat | null {
        NullAudioFormat.jclinit();
        return NullAudioFormat.jv_NULL_AUDIO_FORMAT;
    }
    static set NULL_AUDIO_FORMAT(value: AudioFormat | null) {
        NullAudioFormat.jclinit();
        NullAudioFormat.jv_NULL_AUDIO_FORMAT = value;
    }
    static jclinit_NULL_AUDIO_FORMAT(): void {
        NullAudioFormat.jv_NULL_AUDIO_FORMAT = new AudioFormat().jinit_AudioFormat_7(AudioFormat.Encoding!.PCM_UNSIGNED, (<f32>0.0), 0, 0, 0, (<f32>0.0), false);
    }

    jinit_NullAudioFormat_0(): NullAudioFormat {
        super.jinit_JObject_0();
        return this;
    }
}

