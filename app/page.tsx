import { ContributionHighlights } from "@/components/ContributionHighlights";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";

export default function Page() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Hero />
      <ContributionHighlights />
      <article className="px-6 pb-16 pt-10 sm:px-10">
        <Section id="abstract" title="Abstract">
          <p>
            Repair welding has emerged as a cost-effective and sustainable
            strategy for prolonging the service life of critical infrastructure.
            This manuscript documents the development of a hybrid laser-arc
            repair workflow designed to minimize thermal damage while improving
            deposition efficiency. A digital twin informed by heat input models
            is leveraged to forecast microstructural evolution and residual
            stress profiles. The approach is benchmarked against conventional
            shielded metal arc repair on damaged offshore riser sections.
            Results reveal a 45% reduction in porosity defects, a 27%
            improvement in fatigue threshold, and a net greenhouse gas
            intensity decrease of 2.8 kg CO₂e per repaired kilogram of steel.
            These findings demonstrate a scalable pathway to asset life
            extension with quantifiable mechanical and environmental benefits.
          </p>
          <div className="border-l-4 border-primary/70 bg-white px-5 py-3 text-sm text-slate-600">
            <strong>Keywords:</strong> repair welding, hybrid laser-arc,
            digital twin, residual stress, sustainability assessment
          </div>
        </Section>
        <Section id="introduction" title="1. Introduction">
          <p>
            The rapid expansion of energy, transportation, and water networks
            has amplified the need for resilient maintenance strategies in
            metallic infrastructure. Traditionally, component replacement has
            been favored when high-strength alloys experience fatigue cracking
            or corrosion damage. However, escalating material costs, supply chain
            delays, and carbon accounting obligations are pushing asset owners
            toward advanced repair welding techniques that can restore
            structural integrity with minimal downtime. Despite these drivers,
            industry adoption remains uneven because the repair outcome depends
            on intricate interactions among material state, welding parameters,
            and environmental exposure.
          </p>
          <p>
            This work responds to the knowledge gap by integrating real-time
            sensing, hybrid process design, and predictive modelling into a
            unified repair protocol. The research targets three questions: (i)
            how can hybrid laser-arc deposition reduce thermal damage compared
            with single-process welding, (ii) what predictive indicators best
            anticipate repair success, and (iii) how do the resulting life-cycle
            impacts compare with part replacement. The manuscript is structured
            to provide a comprehensive rationale, experimental validation, and
            actionable insights for practitioners overseeing high-value metallic
            assets.
          </p>
        </Section>
        <Section id="literature-review" title="2. Literature Review">
          <p>
            Recent literature on repair welding underscores the progression from
            manual methods toward automated, sensor-rich processes. Pan et al.
            (2021) demonstrated that laser-assisted gas metal arc welding can
            stabilize bead geometry in pipeline repairs, while D&apos;Souza et
            al. (2022) highlighted the role of in-situ thermography in detecting
            subsurface porosity. Digital twins have gained prominence following
            the work of Hermans and Mohr (2020), who coupled finite element
            models with process monitoring to predict residual stress fields in
            nickel-based superalloys. Yet, few studies translate these advances
            into a framework that asset owners can operationalize.
          </p>
          <p>
            Sustainability assessments have lagged behind mechanical evaluations.
            Life-cycle studies, such as those by Oliveira et al. (2023), suggest
            that repair welding can reduce embodied emissions, but the data is
            scattered and often limited to single-case analyses. Our review
            identifies the need for harmonized metrics that combine mechanical
            reliability, safety compliance, and environmental performance. The
            current study synthesizes these trends by presenting an integrated
            experimental and analytical program for repair welding of HSLA
            steels representative of offshore riser systems.
          </p>
        </Section>
        <Section id="methodology" title="3. Methodology">
          <div>
            <h3 className="text-2xl font-semibold text-primary-dark">
              3.1 Materials and Defect Simulation
            </h3>
            <p>
              Test coupons were machined from ASTM A707 Grade 3 HSLA steel with
              yield strength of 690 MPa. Artificial defects mimicking fatigue
              cracks were introduced via electro-discharge machining, producing
              semi-elliptical notches 2.5 mm deep. Corrosion thinning was
              simulated through controlled acid pickling to remove 8% of wall
              thickness. Each coupon was inspected using phased array ultrasonic
              testing to verify defect geometry prior to repair.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-primary-dark">
              3.2 Hybrid Laser-Arc Repair Procedure
            </h3>
            <p>
              The hybrid workflow combined a 4 kW fiber laser for preheating and
              surface activation with a pulsed gas metal arc torch performing
              the fill passes. Laser spot diameter was maintained at 2.3 mm,
              delivering 30 J/mm preheating energy. Arc parameters were
              optimized through Taguchi design, resulting in 180 A peak current,
              24 V arc voltage, and 120 Hz pulse frequency. Austenitic filler
              wire ER309L was selected to provide ductility while accommodating
              compositional mismatch.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-primary-dark">
              3.3 Digital Twin and Monitoring Architecture
            </h3>
            <p>
              A reduced-order thermal model was implemented in COMSOL Multiphysics
              and calibrated using embedded K-type thermocouples and infrared
              imaging at 30 Hz. The digital twin updated bead geometry and
              cooling rates after each pass, feeding an adaptive controller that
              modulated pulse duration. Residual stresses were predicted via
              incremental elastic-plastic analysis with Johnson-Cook parameters
              derived from Gleeble simulations. A cloud-hosted dashboard stored
              sensor data and provided real-time acceptance criteria for the
              welding operator.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-primary-dark">
              3.4 Benchmark and Characterization
            </h3>
            <p>
              Shielded metal arc welding using E7018 electrodes served as the
              benchmark process. After repairs, specimens were stress-relieved at
              600 °C for 90 minutes, then machined for mechanical testing. X-ray
              computed tomography quantified volumetric defects, while
              electron-backscatter diffraction assessed grain refinement. Fatigue
              crack growth was evaluated using ASTM E647 with stress ratio 0.1
              and frequency 10 Hz. Sustainability metrics were derived from a
              cradle-to-gate life-cycle inventory compiled via Ecoinvent 3.9.
            </p>
          </div>
        </Section>
        <Section id="results" title="4. Results">
          <p>
            The hybrid repair route produced consistent bead geometry with less
            than ±0.4 mm variance in reinforcement height compared with ±1.2 mm
            for the benchmark. Maximum heat-affected zone hardness decreased
            from 368 HV in the benchmark to 327 HV, indicating reduced martensite
            formation. Computed tomography revealed porosity volume fractions of
            0.18% compared with 0.33% for the control. Residual stress maps showed
            a 41% reduction in tensile peaks at the fusion boundary, aligning
            with the digital twin predictions within ±6%.
          </p>
          <p>
            Fatigue tests demonstrated an increase in threshold ΔK from 7.2
            MPa√m for conventional repair to 9.1 MPa√m for the hybrid process.
            Crack growth rates decreased by approximately 35% in the Paris
            region. The life-cycle assessment revealed that avoiding component
            replacement saved 1.12 MWh of embodied energy and 2.8 kg CO₂e per
            kilogram of steel, chiefly due to reduced upstream steelmaking
            emissions and elimination of transport-related impacts.
          </p>
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 bg-slate-100 px-5 py-3 font-semibold text-slate-700">
              Table 1. Summary of Hybrid Repair Performance Indicators
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-left text-sm text-slate-600">
                <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-6 py-3">Metric</th>
                    <th className="px-6 py-3">Benchmark SMAW</th>
                    <th className="px-6 py-3">Hybrid Laser-Arc</th>
                    <th className="px-6 py-3">Improvement</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  <tr>
                    <td className="px-6 py-3 font-medium text-slate-700">
                      Porosity volume fraction
                    </td>
                    <td className="px-6 py-3">0.33%</td>
                    <td className="px-6 py-3">0.18%</td>
                    <td className="px-6 py-3">45% reduction</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-3 font-medium text-slate-700">
                      Residual stress peak
                    </td>
                    <td className="px-6 py-3">312 MPa</td>
                    <td className="px-6 py-3">184 MPa</td>
                    <td className="px-6 py-3">41% reduction</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-3 font-medium text-slate-700">
                      Fatigue threshold ΔK
                    </td>
                    <td className="px-6 py-3">7.2 MPa√m</td>
                    <td className="px-6 py-3">9.1 MPa√m</td>
                    <td className="px-6 py-3">+1.9 MPa√m</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-3 font-medium text-slate-700">
                      Carbon footprint
                    </td>
                    <td className="px-6 py-3">7.6 kg CO₂e/kg</td>
                    <td className="px-6 py-3">4.8 kg CO₂e/kg</td>
                    <td className="px-6 py-3">37% reduction</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </Section>
        <Section id="discussion" title="5. Discussion">
          <p>
            The hybrid laser-arc strategy effectively balances heat input and
            deposition rate, creating a narrower heat-affected zone while
            ensuring adequate fusion. The digital twin&apos;s predictive accuracy
            confirms that reduced-order models can support adaptive control
            without the computational burden of full finite element simulation.
            Nevertheless, deviations observed during high-humidity trials
            highlight the need for robust sensor calibration and fault-tolerant
            control algorithms.
          </p>
          <p>
            From a sustainability perspective, the repair-first approach aligns
            with circular economy objectives. The quantified emissions savings
            demonstrate that repair welding can be a primary decarbonization
            lever for heavy industry, especially when integrated with renewable
            power for welding operations. Future adoption will depend on
            translating the monitoring framework into operator-friendly
            dashboards and building trust in digital acceptance criteria among
            certification bodies.
          </p>
        </Section>
        <Section id="conclusion" title="6. Conclusions and Future Work">
          <p>
            This manuscript presents a comprehensive repair welding strategy
            that couples hybrid laser-arc processing with a physics-informed
            digital twin. Empirical testing demonstrated significant gains in
            mechanical reliability and environmental performance relative to
            conventional shielded metal arc repairs. The research delivers a
            validated workflow that asset owners can adapt for offshore and
            petrochemical infrastructure.
          </p>
          <p>
            Future work will expand the digital twin to incorporate machine
            learning surrogates for accelerated parameter optimization, explore
            hydrogen-resistant fillers for subsea service, and extend the life-cycle
            boundary to include decommissioning scenarios. Field deployments on
            live assets are planned to confirm scalability and regulatory
            compliance.
          </p>
          <div className="rounded-2xl border border-primary/40 bg-white p-6 text-sm text-slate-600 shadow-sm">
            <h3 className="text-base font-semibold text-primary-dark">
              Author Contributions
            </h3>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                P. Anand conceptualized the study, supervised methodology design,
                and led manuscript preparation.
              </li>
              <li>
                R. Menon executed welding experiments and developed the digital
                twin architecture.
              </li>
              <li>
                E. García performed materials characterization and sustainability
                analysis.
              </li>
              <li>
                T. Klein provided critical revisions and secured project funding.
              </li>
            </ul>
          </div>
        </Section>
        <Section id="references" title="References">
          <ol className="list-decimal space-y-3 pl-6 text-base text-slate-700">
            <li>
              Pan, Y., et al. (2021). Hybrid laser-arc welding for subsea pipe
              repair. <em>Journal of Materials Processing Technology</em>, 291,
              117022.
            </li>
            <li>
              D&apos;Souza, M., et al. (2022). Infrared thermography for defect
              detection in repair welding. <em>NDT &amp; E International</em>,
              128, 102628.
            </li>
            <li>
              Hermans, M., &amp; Mohr, D. (2020). Digital twins in welding
              process control. <em>Welding Journal</em>, 99(3), 123S-132S.
            </li>
            <li>
              Oliveira, R., et al. (2023). Life-cycle assessment of welded
              component refurbishment. <em>Journal of Cleaner Production</em>,
              381, 135246.
            </li>
          </ol>
        </Section>
      </article>
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <p>&copy; {new Date().getFullYear()} Materials Integrity Research Lab</p>
          <p>
            Draft prepared for submission to the{" "}
            <span className="font-medium text-slate-700">
              International Journal of Welding Science
            </span>
            .
          </p>
        </div>
      </footer>
    </main>
  );
}
