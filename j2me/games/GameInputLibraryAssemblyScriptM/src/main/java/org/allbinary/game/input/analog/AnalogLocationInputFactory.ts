// Generated Code Do Not Modify
// package org.allbinary.game.input.analog
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD

@global export class AnalogLocationInputFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.game.input.analog.AnalogLocationInputFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (AnalogLocationInputFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); AnalogLocationInputFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        AnalogLocationInputFactory.jclinitDone = true;
        AnalogLocationInputFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: AnalogLocationInputFactory | null = null;
    static get instance(): AnalogLocationInputFactory | null {
        AnalogLocationInputFactory.jclinit();
        return AnalogLocationInputFactory.jv_instance;
    }
    static set instance(value: AnalogLocationInputFactory | null) {
        AnalogLocationInputFactory.jclinit();
        AnalogLocationInputFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        AnalogLocationInputFactory.jv_instance = new AnalogLocationInputFactory().jinit_AnalogLocationInputFactory_0();
    }
    list: BasicArrayList | null = null;

    jfields_AnalogLocationInputFactory(): void {
    this.list = new BasicArrayListD().jinit_BasicArrayListD_0();
    }
    

    static getInstance(): AnalogLocationInputFactory | null {
        return AnalogLocationInputFactory.instance;
    }
    

    jinit_AnalogLocationInputFactory_0(): AnalogLocationInputFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_AnalogLocationInputFactory();
        return this;
    }
    

    addPlayer(playerInputId: i32): void {
        if (JThrowable.pending !== null) return;
        let analogLocationInput: AnalogLocationInput | null = AnalogLocationInput.NULL_ANALOG_LOCATION_INPUT;
        if (playerInputId < this.list!.size()) { if (JThrowable.pending !== null) return;
            { const jt = changetype<AnalogLocationInput | null>(this.list!.get(playerInputId)); if (JThrowable.pending !== null) return; analogLocationInput = jt; }; if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        if (analogLocationInput == AnalogLocationInput.NULL_ANALOG_LOCATION_INPUT) {
            { const jt = new AnalogLocationInput().jinit_AnalogLocationInput_1(playerInputId); if (JThrowable.pending !== null) return; analogLocationInput = jt; }; if (JThrowable.pending !== null) return;
            this.list!.add(analogLocationInput); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    getInstanceForPlayer(playerInputId: i32): AnalogLocationInput | null {
        if (JThrowable.pending !== null) return null;
        return changetype<AnalogLocationInput | null>(this.list!.get(playerInputId));
    }
    

    getList(): BasicArrayList | null {
        return this.list;
    }
}

