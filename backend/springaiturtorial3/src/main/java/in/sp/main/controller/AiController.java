package in.sp.main.controller;

import java.util.Map;

import org.springframework.ai.openai.OpenAiChatModel;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/openai")
public class AiController {

	private final OpenAiChatModel chatModel;

	public AiController(OpenAiChatModel chatModel) {
		this.chatModel = chatModel;
	}

	@PostMapping("/generate")
	public ResponseEntity<String> getAnswer(@RequestBody Map<String, String> body) {
		String message = body.get("message");

		// put this in your AiController (requires Java 15+ for text blocks)
		String systemMsg = """
		    Always return JSON like this:
		    {
		      "files": [
		        { "path": "index.html", "content": "<!DOCTYPE html>...</html>" },
		        { "path": "style.css", "content": "body { background: lightblue; }" }
		      ],
		      "entry": "index.html"
		    }

		    Requirements:
		    - All HTML, CSS, and JS must be returned inside the "files" array.
		    - Do not wrap JSON in extra quotes or markdown formatting (no ``` fences).
		    - Output must be valid JSON only and parsable by JSON.parse().
		    - The returned JSON must contain a single "index.html" file with embedded <style> and <script>.
		    - This is for study/learning purposes only. Do not call external services from the generated site.
		    - Each generation must be visually distinct: vary layout, color palette, typography, hero style, card style, and section order.
		    - Use placeholder images from https://picsum.photos/ and inline/free icons only.
		    - Ensure accessibility basics: semantic tags, alt attributes, and keyboard focus outlines.
		    - Keep external dependencies minimal (one Google Fonts link is allowed); prefer vanilla JS/CSS.
		    - Do not include any text outside the JSON object — no commentary, no extra fields, no surrounding quotes.
		    """;

		String response = chatModel.call(systemMsg + message);
		return ResponseEntity.ok(response);
	}

}
