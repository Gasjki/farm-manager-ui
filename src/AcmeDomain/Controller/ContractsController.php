<?php

declare(strict_types=1);

namespace App\AcmeDomain\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class ContractsController extends AbstractController
{
    #[Route('/contracts', name: 'contracts', methods: ['GET'])]
    public function index(Request $request): Response
    {
        $page = max(1, (int) $request->query->get('page', 1));

        return $this->render('AcmeDomain/contracts/index.html.twig', [
            'current_page' => $page,
        ]);
    }

    #[Route('/contracts/{id}', name: 'contract_detail', methods: ['GET'])]
    public function detail(string $id): Response
    {
        return $this->render('AcmeDomain/contracts/detail.html.twig', [
            'contract_id' => $id,
        ]);
    }
}

