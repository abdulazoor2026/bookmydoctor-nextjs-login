export default function Footer() {
  return (
    <footer className="bg-blue-950 text-white mt-20">

      <div className="max-w-7xl mx-auto flex justify-between py-16 px-10">

        <div className="space-y-3 text-lg">

          <p>+94 70 3 788 377</p>

          <p>info@bookmydoctor.com</p>

          <p>ABC Hospital, No 110, Main Street</p>

          <p>Maruthamunai, Ampara, Sri Lanka.</p>

        </div>

        <div>

          <h2 className="font-bold mb-4">
            Other
          </h2>

          <div className="space-y-2">

            <p>Terms and Conditions</p>

            <p>FAQ</p>

            <p>Feedback</p>

            <p>Privacy Policy</p>

          </div>

        </div>

      </div>

      <hr />

      <p className="text-center py-5">
        © All Rights Reserved
      </p>

    </footer>
  );
}