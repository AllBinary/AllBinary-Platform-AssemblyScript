// Generated Code Do Not Modify
// package org.allbinary.game.input.analog
// import org.allbinary.graphics.CustomGPoint

@global export class AnalogLocationInput extends JObject {

    jclassName(): string {
        return "org.allbinary.game.input.analog.AnalogLocationInput";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (AnalogLocationInput.jclinitDone) return;
        const jsaved = JThrowable.take(); AnalogLocationInput.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        AnalogLocationInput.jclinitDone = true;
        AnalogLocationInput.jclinit_NULL_ANALOG_LOCATION_INPUT(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_ANALOG_LOCATION_INPUT: AnalogLocationInput | null = null;
    static get NULL_ANALOG_LOCATION_INPUT(): AnalogLocationInput | null {
        AnalogLocationInput.jclinit();
        return AnalogLocationInput.jv_NULL_ANALOG_LOCATION_INPUT;
    }
    static set NULL_ANALOG_LOCATION_INPUT(value: AnalogLocationInput | null) {
        AnalogLocationInput.jclinit();
        AnalogLocationInput.jv_NULL_ANALOG_LOCATION_INPUT = value;
    }
    static jclinit_NULL_ANALOG_LOCATION_INPUT(): void {
        AnalogLocationInput.jv_NULL_ANALOG_LOCATION_INPUT = new AnalogLocationInput().jinit_AnalogLocationInput_1(-1);
    }
    playerId: i32 = 0;
    customGPoint: CustomGPoint | null = null;
    rz: i32 = 0;
    rightTrigger: i32 = 0;
    leftTrigger: i32 = 0;

    jfields_AnalogLocationInput(): void {
    
    
    this.rz = 0;
    this.rightTrigger = 0;
    this.leftTrigger = 0;
    }
    

    jinit_AnalogLocationInput_1(playerId: i32): AnalogLocationInput {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_AnalogLocationInput();
        this.playerId = playerId;
        { const jt = new CustomGPoint().jinit_CustomGPoint_3(0, 0, 0); if (JThrowable.pending !== null) return this; this.customGPoint = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
    

    getPlayerId(): i32 {
        return this.playerId;
    }
    

    getCustomGPoint(): CustomGPoint | null {
        return this.customGPoint;
    }
    

    getRz(): i32 {
        return this.rz;
    }
    

    setRz(rz: i32): void {
        if (JThrowable.pending !== null) return;
        this.rz = rz;
    }
    

    getRightTrigger(): i32 {
        return this.rightTrigger;
    }
    

    setRightTrigger(rightTrigger: i32): void {
        if (JThrowable.pending !== null) return;
        this.rightTrigger = rightTrigger;
    }
    

    getLeftTrigger(): i32 {
        return this.leftTrigger;
    }
    

    setLeftTrigger(leftTrigger: i32): void {
        if (JThrowable.pending !== null) return;
        this.leftTrigger = leftTrigger;
    }
}

