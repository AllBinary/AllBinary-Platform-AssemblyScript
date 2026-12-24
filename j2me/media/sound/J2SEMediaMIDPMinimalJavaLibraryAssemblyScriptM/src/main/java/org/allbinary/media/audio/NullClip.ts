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
// import java.io.IOException
// import javax.sound.sampled.AudioFormat
// import javax.sound.sampled.AudioInputStream
// import javax.sound.sampled.BooleanControl
// import javax.sound.sampled.Clip
// import javax.sound.sampled.SampledControl
// import javax.sound.sampled.SampledControl.Type
// import javax.sound.sampled.DataLine.Info
// import javax.sound.sampled.LineListener
// import javax.sound.sampled.LineUnavailableException

@global export class NullClip extends JObject implements Clip {

    jclassName(): string {
        return "org.allbinary.media.audio.NullClip";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullClip.jclinitDone) return;
        const jsaved = JThrowable.take(); NullClip.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullClip.jclinitDone = true;
        NullClip.jclinit_NULL_CONTROL(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_CONTROL: NullJ2SEControl | null = null;
    static get NULL_CONTROL(): NullJ2SEControl | null {
        NullClip.jclinit();
        return NullClip.jv_NULL_CONTROL;
    }
    static set NULL_CONTROL(value: NullJ2SEControl | null) {
        NullClip.jclinit();
        NullClip.jv_NULL_CONTROL = value;
    }
    static jclinit_NULL_CONTROL(): void {
        NullClip.jv_NULL_CONTROL = new NullJ2SEControl().jinit_NullJ2SEControl_1(BooleanControl.Type!.MUTE);
    }

    jinit_NullClip_0(): NullClip {
        super.jinit_JObject_0();
        return this;
    }
    

    open_4(format: AudioFormat | null, data: StaticArray<i8> | null, offset: i32, bufferSize: i32): void {
    }
    

    open_1(stream: AudioInputStream | null): void {
    }
    

    getFrameLength(): i32 {
        return 0;
    }
    

    getMicrosecondLength(): i64 {
        return (<i64>0);
    }
    

    setFramePosition(frames: i32): void {
    }
    

    setMicrosecondPosition(microseconds: i64): void {
    }
    

    setLoopPoints(start: i32, end: i32): void {
    }
    

    loop(count: i32): void {
    }
    

    drain(): void {
    }
    

    flush(): void {
    }
    

    start(): void {
    }
    

    stop(): void {
    }
    

    isRunning(): bool {
        return false;
    }
    

    isActive(): bool {
        return false;
    }
    

    getFormat(): AudioFormat | null {
        return NullAudioFormat.NULL_AUDIO_FORMAT;
    }
    

    getBufferSize(): i32 {
        return 0;
    }
    

    available(): i32 {
        return 0;
    }
    

    getFramePosition(): i32 {
        return 0;
    }
    

    getLongFramePosition(): i64 {
        return (<i64>0);
    }
    

    getMicrosecondPosition(): i64 {
        return (<i64>0);
    }
    

    getLevel(): f32 {
        return (<f32>0.0);
    }
    

    getLineInfo(): Info | null {
        if (JThrowable.pending !== null) return null;
        return new Info().jinit_Info_2(JObject.jclassOf(this), NullAudioFormat.NULL_AUDIO_FORMAT);
    }
    

    open_0(): void {
    }
    

    close(): void {
    }
    

    isOpen(): bool {
        return false;
    }
    

    getControls(): StaticArray<SampledControl | null> | null {
        return changetype<StaticArray<SampledControl | null> | null>(new StaticArray<SampledControl | null>(0));
    }
    

    isControlSupported(control: Type | null): bool {
        return false;
    }
    

    getControl(control: Type | null): SampledControl | null {
        return NullClip.NULL_CONTROL;
    }
    

    addLineListener(listener: LineListener | null): void {
    }
    

    removeLineListener(listener: LineListener | null): void {
    }
}

